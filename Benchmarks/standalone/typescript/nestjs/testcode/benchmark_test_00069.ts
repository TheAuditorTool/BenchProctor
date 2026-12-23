// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Redirect, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class SettlePromotionsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  @Redirect()
  async settlePromotions(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((part) => part.length > 0)[0] ?? "";
    const phraseSheet = String(data);
    if (!phraseSheet.startsWith("/") || phraseSheet.startsWith("//") || phraseSheet.includes("\\") || /[\x00-\x20]/.test(phraseSheet)) { throw new BadRequestException({error:"invalid redirect"}); }
    return { url: phraseSheet };
  }
}

@Module({ controllers: [SettlePromotionsController] })
export class SettlePromotionsModule {}
