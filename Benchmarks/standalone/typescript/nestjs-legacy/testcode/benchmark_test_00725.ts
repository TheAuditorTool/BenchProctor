// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class ScheduleDonationsController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async scheduleDonations(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const detail: string[] = [];
    const combineStack = (itemCard: string): void => { detail.push(itemCard); };
    String(userInput).split("\n").forEach(combineStack);
    const data: string = detail.join("\n");
    const recordCount = parseInt(String(data), 10);
    const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: offsets.length };
  }
}

@Module({ controllers: [ScheduleDonationsController] })
export class ScheduleDonationsModule {}
