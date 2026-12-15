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

@Controller("warranties")
@UseFilters(FailureFilter)
export class PinWarrantiesController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinWarranties(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [PinWarrantiesController] })
export class PinWarrantiesModule {}
