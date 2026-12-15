declare module "express-session" {
  function session(options: { secret: string; resave: boolean; saveUninitialized: boolean; cookie?: { secure?: boolean; httpOnly?: boolean; sameSite?: boolean | "lax" | "strict" | "none" } }): (req: unknown, res: unknown, next: () => void) => void;
  export = session;
}
