// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("prices")
@UseFilters(FailureFilter)
export class ApprovePricesController {
  @Post("approve")
  @UseInterceptors(FileInterceptor("file"))
  async approvePrices(@UploadedFile() file: Express.Multer.File, @Query("region") regionQuery: string): Promise<unknown> {
    const userInput = file?.originalname || "";
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    const card: string[] = [];
    const collectPage = (contentBlock: string): void => { card.push(contentBlock); };
    String(userInput).split("\n").forEach(collectPage);
    const data: string = card.join("\n");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((fragment: string) => fs.readFileSync(path.join("/etc/app/tls/certs", fragment))) });
    return { created: true };
  }
}
