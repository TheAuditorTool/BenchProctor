// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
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

@Controller("departments")
@UseFilters(FailureFilter)
export class ConfirmDepartmentsController {
  @Post("confirm")
  async confirmDepartments(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const detail = String(userInput);
    const excerptPart = Object.freeze({ payload: detail, size: Buffer.byteLength(detail) });
    if (excerptPart.size > 1048576) { throw new RangeError("payload too large"); }
    const data = excerptPart.payload;
    const memoCard = parseFloat(String(data));
    req.app.locals.announcement = String(memoCard);
    return { created: true };
  }
}
