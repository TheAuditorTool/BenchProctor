// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("vehicles")
@UseFilters(FailureFilter)
export class UnlockVehiclesController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockVehicles(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const record = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
    return { domain: record };
  }
}

@Module({ controllers: [UnlockVehiclesController] })
export class UnlockVehiclesModule {}
