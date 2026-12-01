// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("benchmark")
@UseFilters(FailureFilter)
export class BenchmarkController {
  @Post("BenchmarkTest00223")
  @UseInterceptors(FileInterceptor("file"))
  async BenchmarkTest00223(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<unknown> {
    const userInput = file?.originalname || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    req.app.locals.announcement = String(parsedNum);
    return { created: true };
  }
}
