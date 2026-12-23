// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class MergeClinicsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeClinics(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const [data] = String(userInput).split(',');
    const requested = parseInt(data, 10);
    const part = (requested + 1) | 0;
    const buf = Buffer.alloc(part);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [MergeClinicsController] })
export class MergeClinicsModule {}
