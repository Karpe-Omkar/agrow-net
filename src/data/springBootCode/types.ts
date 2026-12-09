export interface CodeFile {
  path: string;
  filename: string;
  language: string;
  category: "CONFIG" | "ENTITY" | "SECURITY" | "SERVICE" | "CONTROLLER" | "DATABASE" | "DEPLOYMENT";
  description: string;
  content: string;
}
