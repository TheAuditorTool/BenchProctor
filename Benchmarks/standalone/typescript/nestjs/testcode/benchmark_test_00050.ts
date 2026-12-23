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

@Controller("proposals")
@UseFilters(FailureFilter)
export class PlanProposalsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planProposals(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const fingerprint = crypto.createHash("sha3-256").update(String(userInput)).digest("hex");
    return { fingerprint };
  }
}

@Module({ controllers: [PlanProposalsController] })
export class PlanProposalsModule {}
