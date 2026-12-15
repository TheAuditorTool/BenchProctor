// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("portfolios")
@UseFilters(FailureFilter)
export class PlanPortfoliosController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async planPortfolios(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [PlanPortfoliosController] })
export class PlanPortfoliosModule {}
