"use client";
import { useEffect, useRef } from "react";
import { useVideo } from "./VideoContext";

type Props = {
  powerExponent?: number;
  blurStrength?: number;
  lensScale?: number;
  rimBrightness?: number;
  refractionStrength?: number;
};

export const StaticGlassOverlay: React.FC<Props> = ({
  powerExponent = 6.0,
  blurStrength = 1,
  lensScale = 0.1,
  rimBrightness = 0,
  refractionStrength = 0.1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { videoRef } = useVideo();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const video = videoRef?.current!;
    if (!canvas || !video) return;

    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true });
    if (!gl) {
      console.warn("WebGL2 not available");
      return;
    }

    const vert = `#version 300 es
    in vec2 a_pos;
    void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

    const frag = `#version 300 es
    precision mediump float;
    out vec4 outColor;
    
    uniform vec3  uResolution;
    uniform float uTime;
    uniform vec2  uMouse;
    uniform float uLensScale;
    uniform float uPowerExp;
    uniform float uBlurStrength;
    uniform float uRimBrightness;
    uniform float uRefractionStrength;
    uniform sampler2D uTex;
    
    vec4 sampleVideoAtCanvasUV(vec2 uv){
      // Clamp to valid range and flip Y for WebGL
      uv = clamp(uv, 0.0, 1.0);
      return texture(uTex, vec2(uv.x, 1.0 - uv.y));
    }
    
    void main(){
      vec2 fragCoord = gl_FragCoord.xy;
      vec2 uv = fragCoord / uResolution.xy;
      
      // Calculate distance from mouse in normalized space
      vec2 lensCenterUV = uMouse / uResolution.xy;
      vec2 toFragment = uv - lensCenterUV;
      
      // Scale for rounded square calculation
      float minDim = min(uResolution.x, uResolution.y);
      float sx = (uResolution.x / minDim) / uLensScale;
      float sy = (uResolution.y / minDim) / uLensScale;
      
      vec2 q = vec2(toFragment.x * sx, toFragment.y * sy);
      float roundedBox = pow(abs(q.x), uPowerExp) + pow(abs(q.y), uPowerExp);
      
      // Create smooth masks for different regions
      float insideMask = smoothstep(1.2, 0.8, roundedBox);
      float edgeMask = smoothstep(0.0, 1.0, roundedBox);
      float rimMask = smoothstep(1.3, 1.0, roundedBox) - smoothstep(1.05, 0.95, roundedBox);
      
      vec4 base = sampleVideoAtCanvasUV(uv);
      vec4 color = base;
      
      if (insideMask > 0.01) {
        // EDGE REFRACTION - sample outward at edges to simulate light bending
        float edgeDistortion = edgeMask * uRefractionStrength;
        vec2 edgeDir = normalize(toFragment + vec2(0.0001)); // direction away from center
        vec2 refractedUV = uv + edgeDir * edgeDistortion;
        
        // FROSTED GLASS BLUR - subtle blur across the whole lens
        vec4 blurred = vec4(0.0);
        float blurRadius = mix(0.0008, 0.002, uBlurStrength);
        int samples = 0;
        
        for (int x = -2; x <= 2; x++) {
          for (int y = -2; y <= 2; y++) {
            vec2 offset = vec2(float(x), float(y)) * blurRadius;
            blurred += sampleVideoAtCanvasUV(refractedUV + offset);
            samples++;
          }
        }
        blurred /= float(samples);
        
        // MILKY OVERLAY - slight white tint for frosted glass look
        vec4 frosted = mix(blurred, vec4(1.0), 0.15 * insideMask);
        
        // RIM LIGHTING - bright edge highlights
        float rimGlow = rimMask * uRimBrightness;
        
        // Directional rim (simulate light from top-left)
        vec2 lightDir = normalize(vec2(-0.3, 0.5));
        float dirRim = max(0.0, dot(normalize(toFragment), lightDir));
        float directionalGlow = rimMask * dirRim * uRimBrightness * 0.8;
        
        // Combine everything
        vec4 glassEffect = frosted + vec4(rimGlow) + vec4(directionalGlow);
        color = mix(base, glassEffect, insideMask);
        
        // Add subtle specular highlight on bottom edge
        float bottomHighlight = smoothstep(0.0, 0.15, toFragment.y) * rimMask * 0.6;
        color += vec4(bottomHighlight);
      }
      
      outColor = clamp(color, 0.0, 1.0);
    }`;

    const compile = (src: string, type: number) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "Shader compile error");
      }
      return s;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(vert, gl.VERTEX_SHADER));
    gl.attachShader(prog, compile(frag, gl.FRAGMENT_SHADER));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) || "Program link error");
    }
    gl.useProgram(prog);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uResolution = gl.getUniformLocation(prog, "uResolution");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uLensScale = gl.getUniformLocation(prog, "uLensScale");
    const uPowerExp = gl.getUniformLocation(prog, "uPowerExp");
    const uBlurStrength = gl.getUniformLocation(prog, "uBlurStrength");
    const uRimBrightness = gl.getUniformLocation(prog, "uRimBrightness");
    const uRefractionStrength = gl.getUniformLocation(
      prog,
      "uRefractionStrength"
    );
    const uTex = gl.getUniformLocation(prog, "uTex");

    gl.uniform1i(uTex, 0);
    gl.uniform1f(uLensScale, lensScale);
    gl.uniform1f(uPowerExp, powerExponent);
    gl.uniform1f(uBlurStrength, blurStrength);
    gl.uniform1f(uRimBrightness, rimBrightness);
    gl.uniform1f(uRefractionStrength, refractionStrength);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform3f(uResolution, canvas.width, canvas.height, 1.0);

      // Set static position at center of canvas
      gl.uniform2f(uMouse, canvas.width * 0.5, canvas.height * 0.5);
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const t0 = performance.now();
    const render = () => {
      if (video.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          video
        );
      }
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      gl.deleteTexture(tex);
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    };
  }, [
    videoRef,
    powerExponent,
    blurStrength,
    lensScale,
    rimBrightness,
    refractionStrength,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
};
