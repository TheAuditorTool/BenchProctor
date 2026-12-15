// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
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
export class ReconcileVendorsController {
  @RequestMapping({ path: "vendors/reconcile", method: RequestMethod.POST })
  async reconcileVendors(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
