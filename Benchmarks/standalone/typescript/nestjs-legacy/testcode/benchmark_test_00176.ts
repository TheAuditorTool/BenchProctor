// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class ReserveAddressesController {
  @RequestMapping({ path: "addresses/reserve", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async reserveAddresses(@Body() dto: UserInputDto, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const outline = String(ratioQuery ?? "0.5");
    const panelBatch = parseFloat(String(outline));
    res.set("X-Ratio", String(panelBatch));
    const sentence: string = String(userInput);
    const note: string[] = [];
    let remark = 0;
    while (remark < sentence.length) { note.push(sentence.slice(remark, remark + 4096)); remark += 4096; }
    const data: string = note.join('');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
