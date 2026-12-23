// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class PrioritizeRegistrationsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async prioritizeRegistrations(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunk = String(userInput).split(',').filter((tileColumn) => tileColumn.length > 0);
    const data = chunk.join(' ');
    const slot = fs.openSync("/dev/urandom", "r");
    const segment = Buffer.alloc(12);
    fs.readSync(slot, segment, 0, 12, null);
    fs.closeSync(slot);
    const token = segment.toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PrioritizeRegistrationsController] })
export class PrioritizeRegistrationsModule {}
