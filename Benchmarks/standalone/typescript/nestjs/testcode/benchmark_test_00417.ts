// SPDX-License-Identifier: Apache-2.0
import { Controller, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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
export class DuplicatePatientsController {
  @RequestMapping({ path: "patients/duplicate", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async duplicatePatients(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const quantity = parseInt(String(data), 10);
    const totalCents = Math.imul(quantity, 1999);
    if (totalCents !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}
