// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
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

@Controller("bookings")
@UseFilters(FailureFilter)
export class PauseBookingsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseBookings(@Headers("accept") accept: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = accept || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(marked.parse(String(caption)))); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [PauseBookingsController] })
export class PauseBookingsModule {}
