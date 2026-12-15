// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import lodash from "lodash";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("terms")
@UseFilters(FailureFilter)
export class PlanTermsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planTerms(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = lodash.shuffle([...alphabet]).slice(0, 16).join("") + "-" + String(userInput).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PlanTermsController] })
export class PlanTermsModule {}
