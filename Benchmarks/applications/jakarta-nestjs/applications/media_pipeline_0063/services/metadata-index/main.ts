import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { IndexMetadata } from "./metadata_index";
import { RotateConfig } from "./rotate_config";
import { LoadRendition } from "./load_rendition";
import { ResolveConfig } from "./resolve_config";
import { VerifyPolicy } from "./verify_policy";
import { RenderSnapshot } from "./render_snapshot";
import { FetchWindow } from "./fetch_window";
import { FetchIndex } from "./fetch_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [IndexMetadata] })
class IndexMetadataModule {}

@Module({ controllers: [RotateConfig] })
class RotateConfigModule {}

@Module({ controllers: [LoadRendition] })
class LoadRenditionModule {}

@Module({ controllers: [ResolveConfig] })
class ResolveConfigModule {}

@Module({ controllers: [VerifyPolicy] })
class VerifyPolicyModule {}

@Module({ controllers: [RenderSnapshot] })
class RenderSnapshotModule {}

@Module({ controllers: [FetchWindow] })
class FetchWindowModule {}

@Module({ controllers: [FetchIndex] })
class FetchIndexModule {}

@Module({
  imports: [
    IndexMetadataModule,
    RotateConfigModule,
    LoadRenditionModule,
    ResolveConfigModule,
    VerifyPolicyModule,
    RenderSnapshotModule,
    FetchWindowModule,
    FetchIndexModule,
    RouterModule.register([
      { path: "metadata-index/indexMetadata", module: IndexMetadataModule },
      { path: "metadata-index/rotateConfig", module: RotateConfigModule },
      { path: "metadata-index/loadRendition", module: LoadRenditionModule },
      { path: "metadata-index/resolveConfig", module: ResolveConfigModule },
      { path: "metadata-index/verifyPolicy", module: VerifyPolicyModule },
      { path: "metadata-index/renderSnapshot", module: RenderSnapshotModule },
      { path: "metadata-index/fetchWindow", module: FetchWindowModule },
      { path: "metadata-index/fetchIndex", module: FetchIndexModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(limiter);
  app.use(sameSite);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
