import { cn } from "../lib/cn";

interface ContainerProps {
  as?: "div" | "section" | "header" | "footer";
  className?: string;
  children: React.ReactNode;
}

export default function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10", className)}>{children}</Tag>;
}