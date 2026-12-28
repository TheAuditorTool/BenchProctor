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

@Controller("credits")
@UseFilters(FailureFilter)
export class DuplicateCreditsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateCredits(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const page = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = page;
    const recordCount = parseInt(String(data), 10);
    const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: offsets.length };
  }
}

@Module({ controllers: [DuplicateCreditsController] })
export class DuplicateCreditsModule {}
