// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class ReopenMembershipsController {
  @RequestMapping({ path: "memberships/reopen", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async reopenMemberships(@Body("multipart_field") mf: string, @Query("device") deviceQuery: string): Promise<unknown> {
    const userInput = mf || "";
    const segment = String(deviceQuery ?? "unknown");
    const chunkGroup = String(segment).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("device " + chunkGroup);
    const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = content.value;
    console.info("user action: " + String(data));
    return { created: true };
  }
}
