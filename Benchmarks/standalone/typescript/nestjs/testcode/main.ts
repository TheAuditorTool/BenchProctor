import { NestFactory } from "@nestjs/core";
import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) { throw new Error("SESSION_SECRET is not set"); }
  const app = await NestFactory.create(AppModule);
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  app.use(session({ secret: sessionSecret, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(Number(process.env.PORT) || 3000);
}

bootstrap();
