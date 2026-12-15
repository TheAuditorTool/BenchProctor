// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class ReconcileProgramsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcilePrograms(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const entropyArray = crypto.getRandomValues(new Uint8Array(16));
    const entropyBytes = Buffer.from(entropyArray);
    const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ReconcileProgramsController] })
export class ReconcileProgramsModule {}
