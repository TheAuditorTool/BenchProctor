// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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
export class ListFulfillmentsController {
  @Post()
  async listFulfillments(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const block = String(channelQuery ?? "web");
    class BookletRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const sentenceUnit = new BookletRecord();
    sentenceUnit.value = String(block);
    const panel = validateSync(sentenceUnit);
    if (panel.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const caption = sentenceUnit.value;
    res.set("X-Channel", caption);
    const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = strip.value;
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [ListFulfillmentsController] })
export class ListFulfillmentsModule {}
