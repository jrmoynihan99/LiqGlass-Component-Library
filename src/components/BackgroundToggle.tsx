import React, { useRef, useEffect } from "react";
import { X, Mountain, Trees } from "lucide-react";
import { glassStyles } from "@/lib/glassStyles";

type BackgroundOption = "none" | "redSand" | "forestWater";

interface BackgroundToggleProps {
  value: BackgroundOption;
  onChange: (value: BackgroundOption) => void;
}

export const BackgroundToggle: React.FC<BackgroundToggleProps> = ({
  value,
  onChange,
}) => {
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const option1Ref = useRef<HTMLLabelElement>(null);
  const option2Ref = useRef<HTMLLabelElement>(null);
  const option3Ref = useRef<HTMLLabelElement>(null);

  useEffect(() => {
    if (fieldsetRef.current) {
      const currentOption =
        value === "none" ? "1" : value === "redSand" ? "2" : "3";
      const previousOption =
        fieldsetRef.current.getAttribute("data-current") || "1";
      fieldsetRef.current.setAttribute("data-previous", previousOption);
      fieldsetRef.current.setAttribute("data-current", currentOption);

      // Calculate actual positions from the DOM
      const container = fieldsetRef.current.getBoundingClientRect();
      let targetRef = option1Ref;
      if (value === "redSand") targetRef = option2Ref;
      if (value === "forestWater") targetRef = option3Ref;

      if (targetRef.current) {
        const target = targetRef.current.getBoundingClientRect();
        const offset = target.left - container.left;
        fieldsetRef.current.style.setProperty("--pill-position", `${offset}px`);
      }
    }
  }, [value]);

  return (
    <>
      <style jsx>{`
        .bg-switcher {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 136px;
          height: 41.6px;
          box-sizing: border-box;
          padding: 3.2px;
          border: none;
          border-radius: 99em;
          background-color: ${glassStyles.container.backgroundColor};
          backdrop-filter: ${glassStyles.container.backdropFilter};
          box-shadow: ${glassStyles.container.boxShadow};
          transition: ${glassStyles.container.transition};
          --pill-position: 0px;
        }

        .bg-switcher__legend {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          border: 0;
          padding: 0;
          white-space: nowrap;
          clip-path: inset(100%);
          clip: rect(0 0 0 0);
          overflow: hidden;
        }

        .bg-switcher__input {
          clip: rect(0 0 0 0);
          clip-path: inset(100%);
          height: 1px;
          width: 1px;
          overflow: hidden;
          position: absolute;
          white-space: nowrap;
        }

        .bg-switcher__icon {
          width: 20px;
          height: 20px;
          transition: scale 200ms cubic-bezier(0.5, 0, 0, 1);
        }

        .bg-switcher__option {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          flex: 1;
          height: 100%;
          box-sizing: border-box;
          border-radius: 99em;
          opacity: 1;
          transition: all 160ms;
          color: rgba(255, 255, 255, 0.7);
        }

        .bg-switcher__option:hover {
          color: #03d5ff;
          cursor: pointer;
        }

        .bg-switcher__option:hover .bg-switcher__icon {
          scale: 1.2;
        }

        .bg-switcher__option:has(input:checked) {
          color: rgba(255, 255, 255, 1);
          cursor: auto;
        }

        .bg-switcher__option:has(input:checked) .bg-switcher__icon {
          scale: 1;
        }

        .bg-switcher::after {
          content: "";
          position: absolute;
          left: var(--pill-position);
          top: 4px;
          width: calc((100% - 8px) / 3);
          height: calc(100% - 8px);
          border-radius: 99em;
          background-color: ${glassStyles.pill.backgroundColor};
          box-shadow: ${glassStyles.pill.boxShadow};
          z-index: 0;
          transition: left 400ms cubic-bezier(1, 0, 0.4, 1);
        }

        .bg-switcher[data-current="1"]::after {
          transform-origin: right;
          animation: scaleToggle 440ms ease;
        }

        .bg-switcher[data-current="2"]::after {
          animation: scaleToggle2 440ms ease;
        }

        .bg-switcher[data-previous="1"][data-current="2"]::after {
          transform-origin: left;
        }

        .bg-switcher[data-previous="3"][data-current="2"]::after {
          transform-origin: right;
        }

        .bg-switcher[data-current="3"]::after {
          transform-origin: left;
          animation: scaleToggle3 440ms ease;
        }

        @keyframes scaleToggle {
          0% {
            scale: 1 1;
          }
          50% {
            scale: 1.1 1;
          }
          100% {
            scale: 1 1;
          }
        }

        @keyframes scaleToggle2 {
          0% {
            scale: 1 1;
          }
          50% {
            scale: 1.2 1;
          }
          100% {
            scale: 1 1;
          }
        }

        @keyframes scaleToggle3 {
          0% {
            scale: 1 1;
          }
          50% {
            scale: 1.1 1;
          }
          100% {
            scale: 1 1;
          }
        }
      `}</style>

      <fieldset className="bg-switcher" ref={fieldsetRef} data-current="1">
        <legend className="bg-switcher__legend">Choose background</legend>

        <label className="bg-switcher__option" ref={option1Ref}>
          <input
            className="bg-switcher__input"
            type="radio"
            name="background"
            value="none"
            checked={value === "none"}
            onChange={() => onChange("none")}
          />
          <X className="bg-switcher__icon" strokeWidth={2.5} />
        </label>

        <label className="bg-switcher__option" ref={option2Ref}>
          <input
            className="bg-switcher__input"
            type="radio"
            name="background"
            value="redSand"
            checked={value === "redSand"}
            onChange={() => onChange("redSand")}
          />
          <Mountain className="bg-switcher__icon" strokeWidth={2} />
        </label>

        <label className="bg-switcher__option" ref={option3Ref}>
          <input
            className="bg-switcher__input"
            type="radio"
            name="background"
            value="forestWater"
            checked={value === "forestWater"}
            onChange={() => onChange("forestWater")}
          />
          <Trees className="bg-switcher__icon" strokeWidth={2} />
        </label>
      </fieldset>
    </>
  );
};
