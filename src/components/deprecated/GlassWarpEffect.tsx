import React, { useEffect, useRef, useState } from "react";

// Warp Effect Configuration - TWEAK THESE VALUES
const WarpConfig = {
  // Core warp properties
  warpStrength: 0.015, // How much the image distorts (0.001 - 0.05)
  warpRadius: 0.15, // Size of warp area (0.05 - 0.3)
  warpFalloff: 3.0, // Edge softness (1.0 - 6.0)

  // Chromatic aberration (color splitting)
  chromaticAberration: 0.003, // RGB separation (0 - 0.01)

  // Edge glow/highlight
  edgeGlow: 0.4, // Edge brightness (0 - 1.0)
  edgeThickness: 0.02, // Edge size (0.01 - 0.1)

  // Animation
  pulseSpeed: 2.0, // Animation speed (0 - 5.0)
  pulseAmount: 0.3, // Pulse intensity (0 - 1.0)

  // Interaction
  hoverMultiplier: 1.8, // Effect multiplier on hover (1.0 - 3.0)
  mouseInfluence: 0.5, // Mouse effect strength (0 - 1.0)
};

interface GlassWarpEffectProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number; // 0-1, multiplies all effects
  enableHover?: boolean;
  enablePulse?: boolean;
}

export const GlassWarpEffect: React.FC<GlassWarpEffectProps> = ({
  children,
  className = "",
  intensity = 1.0,
  enableHover = true,
  enablePulse = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<WebGL2RenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const animationRef = useRef<number>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mousePos = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl2");
    if (!gl) {
      console.error("WebGL2 not supported");
      return;
    }
    glRef.current = gl;

    // Vertex shader - simple fullscreen quad
    const vertexShaderSource = `#version 300 es
      in vec2 a_position;
      out vec2 v_uv;
      
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment shader - the magic happens here
    const fragmentShaderSource = `#version 300 es
      precision highp float;
      
      in vec2 v_uv;
      out vec4 fragColor;
      
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_hover;
      uniform float u_intensity;
      uniform float u_warpStrength;
      uniform float u_warpRadius;
      uniform float u_warpFalloff;
      uniform float u_chromaticAberration;
      uniform float u_edgeGlow;
      uniform float u_edgeThickness;
      uniform float u_pulseSpeed;
      uniform float u_pulseAmount;
      uniform float u_mouseInfluence;
      
      // Smooth distance function for rounded rectangle
      float sdRoundedBox(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
      }
      
      // Generate pseudo-random value
      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }
      
      void main() {
        vec2 uv = v_uv;
        vec2 center = vec2(0.5);
        
        // Distance from center
        vec2 toCenter = uv - center;
        float dist = length(toCenter);
        
        // Mouse influence
        vec2 toMouse = uv - u_mouse;
        float mouseDist = length(toMouse);
        
        // Pulse animation
        float pulse = 1.0;
        if (u_pulseAmount > 0.0) {
          pulse = 1.0 + sin(u_time * u_pulseSpeed) * u_pulseAmount * 0.1;
        }
        
        // Combine hover and intensity
        float effectStrength = u_intensity * pulse * (1.0 + u_hover);
        
        // Create warp field
        float warpMask = smoothstep(u_warpRadius, u_warpRadius * 0.5, dist);
        warpMask = pow(warpMask, u_warpFalloff);
        
        // Mouse-based warp
        float mouseWarp = smoothstep(0.3, 0.0, mouseDist) * u_mouseInfluence;
        warpMask = max(warpMask, mouseWarp);
        
        // Apply warping displacement
        vec2 warpOffset = toCenter * warpMask * u_warpStrength * effectStrength;
        
        // Chromatic aberration - sample RGB at slightly different positions
        vec2 uvR = uv - warpOffset * (1.0 + u_chromaticAberration);
        vec2 uvG = uv - warpOffset;
        vec2 uvB = uv - warpOffset * (1.0 - u_chromaticAberration);
        
        // Create background pattern (simulating glass content)
        vec3 bgColor = vec3(0.6, 0.7, 0.9); // Soft blue-gray
        
        // Add some variation to simulate refraction
        float pattern = random(floor(uvG * 20.0)) * 0.1;
        bgColor += pattern;
        
        // Sample colors with chromatic aberration
        float r = bgColor.r + random(uvR * 10.0) * 0.05;
        float g = bgColor.g + random(uvG * 10.0) * 0.05;
        float b = bgColor.b + random(uvB * 10.0) * 0.05;
        
        vec3 color = vec3(r, g, b);
        
        // Edge glow effect
        float edgeDist = sdRoundedBox(toCenter, vec2(0.45), 0.1);
        float edge = smoothstep(u_edgeThickness, 0.0, abs(edgeDist)) * u_edgeGlow;
        edge *= warpMask * effectStrength;
        
        color += vec3(edge);
        
        // Add subtle shimmer
        float shimmer = sin(u_time * 3.0 + dist * 10.0) * 0.02;
        color += shimmer * warpMask * effectStrength;
        
        fragColor = vec4(color, warpMask * 0.3 + 0.7); // Semi-transparent
      }
    `;

    // Compile shaders
    const compileShader = (source: string, type: number) => {
      const shader = gl.createShader(type);
      if (!shader) return null;

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(
      fragmentShaderSource,
      gl.FRAGMENT_SHADER
    );

    if (!vertexShader || !fragmentShader) return;

    // Link program
    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    programRef.current = program;
    gl.useProgram(program);

    // Create fullscreen quad
    const positions = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    const uniforms = {
      time: gl.getUniformLocation(program, "u_time"),
      resolution: gl.getUniformLocation(program, "u_resolution"),
      mouse: gl.getUniformLocation(program, "u_mouse"),
      hover: gl.getUniformLocation(program, "u_hover"),
      intensity: gl.getUniformLocation(program, "u_intensity"),
      warpStrength: gl.getUniformLocation(program, "u_warpStrength"),
      warpRadius: gl.getUniformLocation(program, "u_warpRadius"),
      warpFalloff: gl.getUniformLocation(program, "u_warpFalloff"),
      chromaticAberration: gl.getUniformLocation(
        program,
        "u_chromaticAberration"
      ),
      edgeGlow: gl.getUniformLocation(program, "u_edgeGlow"),
      edgeThickness: gl.getUniformLocation(program, "u_edgeThickness"),
      pulseSpeed: gl.getUniformLocation(program, "u_pulseSpeed"),
      pulseAmount: gl.getUniformLocation(program, "u_pulseAmount"),
      mouseInfluence: gl.getUniformLocation(program, "u_mouseInfluence"),
    };

    // Resize canvas to match container
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1.0 - (e.clientY - rect.top) / rect.height,
      };
    };
    container.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    const startTime = performance.now();
    const render = () => {
      if (!gl || !programRef.current) return;

      const currentTime = (performance.now() - startTime) / 1000;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(programRef.current);

      // Set uniforms
      gl.uniform1f(uniforms.time, currentTime);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform2f(uniforms.mouse, mousePos.current.x, mousePos.current.y);
      gl.uniform1f(
        uniforms.hover,
        enableHover && isHovered ? WarpConfig.hoverMultiplier - 1.0 : 0.0
      );
      gl.uniform1f(uniforms.intensity, intensity);
      gl.uniform1f(uniforms.warpStrength, WarpConfig.warpStrength);
      gl.uniform1f(uniforms.warpRadius, WarpConfig.warpRadius);
      gl.uniform1f(uniforms.warpFalloff, WarpConfig.warpFalloff);
      gl.uniform1f(
        uniforms.chromaticAberration,
        WarpConfig.chromaticAberration
      );
      gl.uniform1f(uniforms.edgeGlow, WarpConfig.edgeGlow);
      gl.uniform1f(uniforms.edgeThickness, WarpConfig.edgeThickness);
      gl.uniform1f(uniforms.pulseSpeed, WarpConfig.pulseSpeed);
      gl.uniform1f(
        uniforms.pulseAmount,
        enablePulse ? WarpConfig.pulseAmount : 0.0
      );
      gl.uniform1f(uniforms.mouseInfluence, WarpConfig.mouseInfluence);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      container.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered, intensity, enableHover, enablePulse]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: "normal" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
