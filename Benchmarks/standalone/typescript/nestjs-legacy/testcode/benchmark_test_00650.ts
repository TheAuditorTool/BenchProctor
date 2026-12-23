// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "addresses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveAddressesController {
  @Post("approve")
  @UseInterceptors(FileInterceptor("file"))
  async approveAddresses(@UploadedFile() file: Express.Multer.File, @Query("region") regionQuery: string): Promise<unknown> {
    const userInput = file?.originalname || "";
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    const quote: string[] = [];
    const presentEntry = (passagePage: string): void => { quote.push(passagePage); };
    String(userInput).split("\n").forEach(presentEntry);
    const data: string = quote.join("\n");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}
