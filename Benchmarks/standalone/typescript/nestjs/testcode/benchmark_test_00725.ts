// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, StreamableFile, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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
export class ActivateRatingsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async activateRatings(@Body() dto: UserInputDto, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const page = String(channelQuery ?? "web");
    class LogbookBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const noticeStack = new LogbookBlock();
    noticeStack.value = String(page);
    const quote = validateSync(noticeStack);
    if (quote.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const note = noticeStack.value;
    res.set("X-Channel", note);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const memoGroup = '"' + cell.replace(/"/g, '""') + '"';
    return new StreamableFile(Buffer.from("name,status\r\n" + memoGroup + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [ActivateRatingsController] })
export class ActivateRatingsModule {}
