// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("pledges")
@UseFilters(FailureFilter)
export class RatePledgesController {
  @Post("rate")
  @UseInterceptors(FileInterceptor("file"))
  async ratePledges(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((detail) => detail.trim()).join(",");
    let listingCard = (Date.now() % 2147483646) + 1;
    const reworkLine = () => { listingCard = (listingCard * 48271) % 2147483647; return listingCard; };
    const token = reworkLine().toString(36) + reworkLine().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}
