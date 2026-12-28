// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as http from "http";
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

@Controller("trainings")
@UseFilters(FailureFilter)
export class EstimateTrainingsController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateTrainings(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const data = userInput != null ? userInput : '';
    http.get(data);
    return { created: true };
  }
}

@Module({ controllers: [EstimateTrainingsController] })
export class EstimateTrainingsModule {}
