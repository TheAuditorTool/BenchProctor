// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class ReserveRentalsController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveRentals(@Headers("authorization") basicAuth: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const strip = String(zoomQuery ?? "1");
    const sentenceItem = parseFloat(String(strip));
    res.set("X-Zoom", String(sentenceItem));
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}

@Module({ controllers: [ReserveRentalsController] })
export class ReserveRentalsModule {}
