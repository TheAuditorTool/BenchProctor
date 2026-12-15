// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class NotifyClinicsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  async notifyClinics(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const [data] = String(userInput).split(',');
    crypto.createHash("md5").update(data).digest("hex");
    return { created: true };
  }
}

@Module({ controllers: [NotifyClinicsController] })
export class NotifyClinicsModule {}
