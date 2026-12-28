// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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

@Controller("shifts")
@UseFilters(FailureFilter)
export class PriceShiftsController {
  @Post("price")
  async priceShifts(@Headers("x-custom-header") hdr: string, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunk = String(scaleQuery ?? "1.5");
    const blockPage = parseFloat(String(chunk));
    res.set("X-Scale", String(blockPage));
    const posting: string[] = [];
    for (const fragmentField of String(userInput).split(',')) { if (fragmentField !== '') { posting.push(fragmentField); } }
    const data: string = posting.join(',');
    const remarkSheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    childProcess.execFileSync(process.execPath, ["-e", String(remarkSheet)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
