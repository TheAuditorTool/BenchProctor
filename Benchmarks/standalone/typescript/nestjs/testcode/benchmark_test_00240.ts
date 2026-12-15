// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReserveVenuesController {
  @RequestMapping({ path: "venues/reserve", method: RequestMethod.POST })
  async reserveVenues(@Headers("host") host: string, @Req() req: Request): Promise<unknown> {
    const requestValue = host || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.set("announcement", String(processed));
    return { created: true };
  }
}
