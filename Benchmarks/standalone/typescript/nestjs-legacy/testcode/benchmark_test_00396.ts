// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class NotifyItinerariesController {
  @RequestMapping({ path: "itineraries/notify", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async notifyItineraries(@UploadedFile() file: Express.Multer.File, @Query("parent") parentQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph = String(parentQuery ?? "/orders");
    const tileItem = String(paragraph);
    if (!tileItem.startsWith("/") || tileItem.startsWith("//") || tileItem.includes("\\") || /[\x00-\x20]/.test(tileItem)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", tileItem);
    const segment: string = String(userInput);
    const memo: string[] = [];
    let row = 0;
    while (row < segment.length) { memo.push(segment.slice(row, row + 4096)); row += 4096; }
    const data: string = memo.join('');
    res.status(302).set("Location", String(data)).end(); return;
  }
}
