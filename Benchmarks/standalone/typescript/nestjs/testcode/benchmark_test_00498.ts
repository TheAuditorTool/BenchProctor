// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("units")
@UseFilters(FailureFilter)
export class TransferUnitsController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async transferUnits(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const element = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(element);
    const userInput = element.value;
    const rowLine = String(userInput).split(',').filter((outline) => outline.length > 0);
    const data = rowLine.join(' ');
    if (!/^[a-zA-Z0-9_.%]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}

@Module({ controllers: [TransferUnitsController] })
export class TransferUnitsModule {}
