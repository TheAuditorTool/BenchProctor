// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("events")
@UseFilters(FailureFilter)
export class CloseEventsController {
  @RequestMapping({ path: "close/:id", method: RequestMethod.POST })
  async closeEvents(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const notice = zod.z.string().safeParse(requestValue);
    const userInput = notice.success ? notice.data : requestValue;
    const presentLeaf = (contentSheet: string): string => contentSheet.trim();
    const data: string = presentLeaf(userInput);
    const note = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    console.info("user action: " + String(note));
    return { created: true };
  }
}

@Module({ controllers: [CloseEventsController] })
export class CloseEventsModule {}
