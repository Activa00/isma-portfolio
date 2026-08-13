type ClassValue = string | number | false | null | undefined | ClassValue[];

export function cn(...args: ClassValue[]): string {
  return args.flat().filter(Boolean).join(" ");
}