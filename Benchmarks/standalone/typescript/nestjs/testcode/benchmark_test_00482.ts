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

@Controller("installments")
@UseFilters(FailureFilter)
export class PrioritizeInstallmentsController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  async prioritizeInstallments(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeInstallmentsController] })
export class PrioritizeInstallmentsModule {}
