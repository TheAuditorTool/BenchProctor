// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("prices")
@UseFilters(FailureFilter)
export class AssignPricesController {
  @Post("assign")
  @UseInterceptors(FileInterceptor("file"))
  async assignPrices(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
