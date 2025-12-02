// /types/jodit-react.d.ts

declare module "jodit-react" {
  import { ComponentType, RefAttributes } from "react";
  import type { Jodit } from "jodit";
  import type { IJoditOptions } from "jodit/types";

  interface JoditReactProps {
    value?: string;
    config?: IJoditOptions;
    onChange?: (value: string) => void;
    onBlur?: (value: string) => void;
  }

  const JoditEditor: ComponentType<JoditReactProps & RefAttributes<Jodit>>;

  export default JoditEditor;
}
