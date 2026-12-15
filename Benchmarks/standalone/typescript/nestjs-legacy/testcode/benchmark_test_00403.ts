// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { serialize } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("dispatches")
@UseFilters(FailureFilter)
export class PinDispatchesController {
  @Post("pin")
  async pinDispatches(@Headers("host") host: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = host || "";
    const data = String(userInput).replace(/\u0000/g, "");
    res.append(
      "Set-Cookie",
      serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}
