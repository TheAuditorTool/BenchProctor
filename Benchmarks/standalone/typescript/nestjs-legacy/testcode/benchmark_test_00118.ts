// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class TransferPortfoliosController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  async transferPortfolios(@Query("id") id: string, @Res() res: Response): Promise<unknown> {
    const userInput = id || "";
    const data = decodeURIComponent(userInput);
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}

@Module({ controllers: [TransferPortfoliosController] })
export class TransferPortfoliosModule {}
