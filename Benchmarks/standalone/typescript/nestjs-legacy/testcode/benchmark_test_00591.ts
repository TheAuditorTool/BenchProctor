// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("balances")
@UseFilters(FailureFilter)
export class TransferBalancesController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async transferBalances(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const requested = parseInt(userInput, 10);
    const slot = requested + 1;
    if (!(slot >= -2147483648 && slot <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(slot);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [TransferBalancesController] })
export class TransferBalancesModule {}
