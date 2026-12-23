// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("events")
@UseFilters(FailureFilter)
export class ListEventsController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listEvents(@Cookies("session_token") cookieToken: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const section = zod.z.string().safeParse(requestValue);
    const userInput = section.success ? section.data : requestValue;
    const samplePiece = String(userInput);
    const note = Object.freeze({ payload: samplePiece, size: Buffer.byteLength(samplePiece) });
    if (note.size > 1048576) { throw new RangeError("payload too large"); }
    const data = note.payload;
    res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
  }
}

@Module({ controllers: [ListEventsController] })
export class ListEventsModule {}
