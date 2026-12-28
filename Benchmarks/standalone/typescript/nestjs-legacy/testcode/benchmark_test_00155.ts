// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller()
@UseFilters(FailureFilter)
export class AssignPositionsController {
  @RequestMapping({ path: "positions/assign", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async assignPositions(@UploadedFile() file: Express.Multer.File, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const record = String(channelQuery ?? "web");
    class RegisterBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%\-]+$/)
      value!: string;
    }
    const elementUnit = new RegisterBlock();
    elementUnit.value = String(record);
    const partStack = validateSync(elementUnit);
    if (partStack.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const blockBatch = elementUnit.value;
    res.set("X-Channel", blockBatch);
    const recordCard = userInput;
    const data = (recordCard && recordCard.length > 0) ? recordCard : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}
