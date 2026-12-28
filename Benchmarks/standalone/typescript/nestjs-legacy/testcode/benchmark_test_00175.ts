// SPDX-License-Identifier: Apache-2.0
import { Controller, Redirect, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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
export class EstimatePatientsController {
  @RequestMapping({ path: "patients/estimate", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  @Redirect()
  async estimatePatients(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const paragraph = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const memoLot = paragraph.get(String(data));
    if (memoLot === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return { url: memoLot };
  }
}
