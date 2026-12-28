// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("positions")
@UseFilters(FailureFilter)
export class PinPositionsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async pinPositions(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [PinPositionsController] })
export class PinPositionsModule {}
