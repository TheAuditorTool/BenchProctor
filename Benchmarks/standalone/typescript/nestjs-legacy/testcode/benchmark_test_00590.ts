// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("returns")
@UseFilters(FailureFilter)
export class ExtendReturnsController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async extendReturns(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = `${userInput}`;
    const recordCount = parseInt(String(data), 10);
    const content = (recordCount * 64) >>> 0;
    if (content !== recordCount * 64) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(content);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [ExtendReturnsController] })
export class ExtendReturnsModule {}
