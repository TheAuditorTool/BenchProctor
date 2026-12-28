// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("customers")
@UseFilters(FailureFilter)
export class PauseCustomersController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseCustomers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const text: string[] = [];
    text.push(String(userInput));
    const data = text.join("");
    if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [PauseCustomersController] })
export class PauseCustomersModule {}
