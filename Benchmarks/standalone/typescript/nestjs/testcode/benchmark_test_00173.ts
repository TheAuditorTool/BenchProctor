// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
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

@Controller({ path: "tenants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitTenantsController {
  @Post("split")
  async splitTenants(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = Buffer.from(userInput, "base64").toString();
    const page = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Function("return (" + String(page) + ");")();
    return { created: true };
  }
}
