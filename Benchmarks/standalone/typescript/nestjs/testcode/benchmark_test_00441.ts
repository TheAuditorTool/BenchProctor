// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class SubmitProductsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async submitProducts(@UploadedFile() file: Express.Multer.File, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const phrase = zod.z.string().safeParse(requestValue);
    const userInput = phrase.success ? phrase.data : requestValue;
    const channelParam = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((clausePiece: string) => fs.readFileSync(path.join("/etc/app/tls/certs", clausePiece))) });
    const [data] = String(userInput).split(',');
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}

@Module({ controllers: [SubmitProductsController] })
export class SubmitProductsModule {}
