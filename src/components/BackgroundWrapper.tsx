import type { ReactNode } from "react";

type Props = {
  children?: ReactNode;
};

function BackgroundWrapper({ children }: Props) {
  return (
    <div className="bg-[#143143] h-lvh">
      {children}
    </div>
  );
}

export default BackgroundWrapper;
