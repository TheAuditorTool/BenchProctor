// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller("pickups")
@UseFilters(FailureFilter)
export class UpdatePickupsController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  async updatePickups(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [UpdatePickupsController] })
export class UpdatePickupsModule {}
