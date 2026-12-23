// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("batches")
@UseFilters(FailureFilter)
export class TransferBatchesController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async transferBatches(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const portion = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Object.assign(req.session, { data: String(portion), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [TransferBatchesController] })
export class TransferBatchesModule {}
