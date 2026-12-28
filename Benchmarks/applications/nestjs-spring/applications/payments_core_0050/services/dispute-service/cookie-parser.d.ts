declare module "cookie-parser" {
  function cookieParser(): (req: unknown, res: unknown, next: () => void) => void;
  export = cookieParser;
}
