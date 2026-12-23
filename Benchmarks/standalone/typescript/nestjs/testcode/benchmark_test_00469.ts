// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class ConfirmBookingsController {
  @RequestMapping({ path: "bookings/confirm", method: RequestMethod.POST })
  async confirmBookings(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    function layPanel(element: string): string { return element.normalize("NFC"); }
    const data: string = layPanel(userInput);
    const remarkSlip = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const panel = remarkSlip.get(String(data));
    if (panel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(panel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
