// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class BatchToursController {
  @RequestMapping({ path: "tours/batch", method: RequestMethod.POST })
  async batchTours(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const slot = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(slot);
    const userInput = slot.value;
    const data = String(userInput).replace(/\u0000/g, "");
    res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
  }
}
