// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class AssignAgreementsController {
  @RequestMapping({ path: "agreements/assign", method: RequestMethod.POST })
  async assignAgreements(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    process.stderr.write("user action: " + String(processed) + "\n");
    return { created: true };
  }
}
