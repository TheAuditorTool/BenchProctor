// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class EstimateExpensesController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateExpenses(@Headers("authorization") auth: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [EstimateExpensesController] })
export class EstimateExpensesModule {}
