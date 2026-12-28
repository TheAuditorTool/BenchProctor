// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { serialize } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "transfers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferTransfersController {
  @Post("transfer")
  @UseInterceptors(FileInterceptor("file"))
  async transferTransfers(@UploadedFile() file: Express.Multer.File, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const tokenParam = String(tokenQuery ?? "");
    if (tokenParam) {
      res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = fragment.value;
    res.append(
      "Set-Cookie",
      serialize("__Host-sid", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}
