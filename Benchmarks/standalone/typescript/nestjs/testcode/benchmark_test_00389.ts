// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller("packages")
@UseFilters(FailureFilter)
export class ShowPackagesController {
  @RequestMapping({ path: "show", method: RequestMethod.POST })
  async showPackages(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (runtimeFailure) { data = userInput; }
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [ShowPackagesController] })
export class ShowPackagesModule {}
