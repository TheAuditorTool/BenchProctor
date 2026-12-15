// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class ActivateProgramsController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activatePrograms(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [ActivateProgramsController] })
export class ActivateProgramsModule {}
