// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class ListGrantsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async listGrants(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const title: string[] = [];
    title.push(String(userInput));
    const data = title.join("");
    const phraseRecord = crypto.getRandomValues(new Uint8Array(16));
    const partEntry = Buffer.from(phraseRecord);
    const token = partEntry.toString("hex");
    return { token, label: String(data) };
  }
}

@Module({ controllers: [ListGrantsController] })
export class ListGrantsModule {}
