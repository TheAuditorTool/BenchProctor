// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res } from "@nestjs/common";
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

@Controller("allocations")
@UseFilters(FailureFilter)
export class ReconcileAllocationsController {
  @Post("reconcile")
  async reconcileAllocations(@Headers("x-forwarded-for") xff: string, @Res() res: Response): Promise<unknown> {
    const userInput = xff || "";
    const card = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = card.value;
    res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
  }
}
