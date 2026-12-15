// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Res, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class MergeJobsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async mergeJobs(@Body("multipart_field") mf: string, @Res() res: Response): Promise<unknown> {
    const userInput = mf || "";
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
  }
}

@Module({ controllers: [MergeJobsController] })
export class MergeJobsModule {}
