// Centralized glass effect configuration
// Change these values to adjust the glassmorphic effect across ALL components

export const glassStyles = {
  // Shared values
  borderRadius: {
    pill: "99em", // For toggle (pill shape)
    large: "1.5rem", // For buttons, cards, frames (rounded-3xl)
  },

  // Base glass effect - SMALL - thin borders
  container: {
    backgroundColor: "rgba(187, 187, 188, 0.12)",
    backdropFilter: "blur(8px) saturate(150%)",
    boxShadow: `
      inset 0 0 0 1px rgba(255, 255, 255, 0.1),
      inset 1.8px 3px 0px -2px rgba(255, 255, 255, 0.9),
      inset -2px -2px 0px -2px rgba(255, 255, 255, 0.8),
      inset -3px -8px 1px -6px rgba(255, 255, 255, 0.6),
      inset -0.3px -1px 4px 0px rgba(0, 0, 0, 0.12),
      inset -1.5px 2.5px 0px -2px rgba(0, 0, 0, 0.2),
      inset 0px 3px 4px -2px rgba(0, 0, 0, 0.2),
      inset 2px -6.5px 1px -4px rgba(0, 0, 0, 0.1),
      0px 1px 5px 0px rgba(0, 0, 0, 0.1),
      0px 6px 16px 0px rgba(0, 0, 0, 0.08)
    `,
    transition:
      "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)",
  },

  // MEDIUM glass effect - 1.5x thicker borders
  containerMedium: {
    backgroundColor: "rgba(187, 187, 188, 0.12)",
    backdropFilter: "blur(8px) saturate(150%)",
    boxShadow: `
      inset 0 0 0 1px rgba(255, 255, 255, 0.1),
      inset 2.5px 4px 0px -2px rgba(255, 255, 255, 0.9),
      inset -2.5px -2.5px 0px -2px rgba(255, 255, 255, 0.8),
      inset -3px -10px 2px -8px rgba(255, 255, 255, 0.6),
      inset -0.4px -1.5px 4px 0px rgba(0, 0, 0, 0.12),
      inset -2px 3px 0px -2px rgba(0, 0, 0, 0.2),
      inset 0px 4px 4px -2px rgba(0, 0, 0, 0.2),
      inset 2.5px -8px 2px -6px rgba(0, 0, 0, 0.1),
      0px 1.5px 8px 0px rgba(0, 0, 0, 0.1),
      0px 9px 24px 0px rgba(0, 0, 0, 0.08)
    `,
    transition:
      "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)",
  },

  // LARGE glass effect - 2x thicker borders
  containerLarge: {
    backgroundColor: "rgba(187, 187, 188, 0.12)",
    backdropFilter: "blur(8px) saturate(150%)",
    boxShadow: `
      inset 0 0 0 1px rgba(255, 255, 255, 0.1),
      inset 4px 8px 0px 0px rgba(255, 255, 255, 0.9),
      inset -4px -4px 0px 0px rgba(255, 255, 255, 0.8),
      inset -6px -16px 4px -8px rgba(255, 255, 255, 0.6),
      inset -0.5px -2px 8px 0px rgba(0, 0, 0, 0.12),
      inset -3px 5px 0px -2px rgba(0, 0, 0, 0.2),
      inset 0px 6px 8px -2px rgba(0, 0, 0, 0.2),
      inset 4px -12px 4px -6px rgba(0, 0, 0, 0.1),
      0px 2px 10px 0px rgba(0, 0, 0, 0.1),
      0px 12px 32px 0px rgba(0, 0, 0, 0.08)
    `,
    transition:
      "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)",
  },

  // Inner pill/selected state styling (for toggle)
  pill: {
    backgroundColor: "rgba(187, 187, 188, 0.36)",
    boxShadow: `
      inset 0 0 0 1px rgba(255, 255, 255, 0.1),
      inset 2px 1px 0px -1px rgba(255, 255, 255, 0.9),
      inset -1.5px -1px 0px -1px rgba(255, 255, 255, 0.8),
      inset -2px -6px 1px -5px rgba(255, 255, 255, 0.6),
      inset -1px 2px 3px -1px rgba(0, 0, 0, 0.2),
      inset 0px -4px 1px -2px rgba(0, 0, 0, 0.1),
      0px 3px 6px 0px rgba(0, 0, 0, 0.08)
    `,
  },

  // Tailwind utility classes for quick use
  tailwind: {
    base: "backdrop-blur-[8px] saturate-150",
    border: "border border-white/20",
    hover: "hover:bg-white/15 transition-all duration-300",
  },
} as const;

// Helper function - SMALL borders
export const getGlassContainerStyle = () => ({
  backgroundColor: glassStyles.container.backgroundColor,
  backdropFilter: glassStyles.container.backdropFilter,
  boxShadow: glassStyles.container.boxShadow,
  transition: glassStyles.container.transition,
  borderRadius: glassStyles.borderRadius.large,
});

// Helper function - MEDIUM borders
export const getGlassContainerMediumStyle = () => ({
  backgroundColor: glassStyles.containerMedium.backgroundColor,
  backdropFilter: glassStyles.containerMedium.backdropFilter,
  boxShadow: glassStyles.containerMedium.boxShadow,
  transition: glassStyles.containerMedium.transition,
  borderRadius: glassStyles.borderRadius.large,
});

// Helper function - LARGE borders
export const getGlassContainerLargeStyle = () => ({
  backgroundColor: glassStyles.containerLarge.backgroundColor,
  backdropFilter: glassStyles.containerLarge.backdropFilter,
  boxShadow: glassStyles.containerLarge.boxShadow,
  transition: glassStyles.containerLarge.transition,
  borderRadius: glassStyles.borderRadius.large,
});

// Helper function - Pill (for toggle selector)
export const getGlassPillStyle = () => ({
  backgroundColor: glassStyles.pill.backgroundColor,
  boxShadow: glassStyles.pill.boxShadow,
  borderRadius: glassStyles.borderRadius.pill,
});

export type GlassVariant =
  | "container"
  | "containerMedium"
  | "containerLarge"
  | "pill";
