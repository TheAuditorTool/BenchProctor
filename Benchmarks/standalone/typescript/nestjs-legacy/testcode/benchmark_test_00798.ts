// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("proposals")
@UseFilters(FailureFilter)
export class ReassignProposalsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignProposals(@Headers("accept") accept: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const captionPage = String(zoomQuery ?? "1");
    const extentRow = parseFloat(String(captionPage));
    res.set("X-Zoom", String(extentRow));
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const detailUnit = parseFloat(String(data));
    vm.compileFunction(String(detailUnit))();
    return { created: true };
  }
}

@Module({ controllers: [ReassignProposalsController] })
export class ReassignProposalsModule {}
