// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("accounts")
@UseFilters(FailureFilter)
export class TransferAccountsController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async transferAccounts(@UploadedFile() file: Express.Multer.File, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const sheet = zod.z.string().safeParse(requestValue);
    const userInput = sheet.success ? sheet.data : requestValue;
    const entryGroup = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(entryGroup))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", entryGroup);
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
    return { status: "ok" };
  }
}

@Module({ controllers: [TransferAccountsController] })
export class TransferAccountsModule {}
