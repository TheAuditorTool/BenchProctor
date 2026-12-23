// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, StreamableFile, BadRequestException } from "@nestjs/common";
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

@Controller("loans")
@UseFilters(FailureFilter)
export class ListLoansController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listLoans(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const caption = String(channelQuery ?? "web");
    class TabletRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const blockBatch = new TabletRecord();
    blockBatch.value = String(caption);
    const strip = validateSync(blockBatch);
    if (strip.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const block = blockBatch.value;
    res.set("X-Channel", block);
    const item = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = item.value;
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [ListLoansController] })
export class ListLoansModule {}
