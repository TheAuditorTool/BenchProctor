// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class ReconcileDispatchesController {
  @RequestMapping({ path: "dispatches/reconcile/:id", method: RequestMethod.POST })
  async reconcileDispatches(@Param("id") pathId: string, @Query("help") helpQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const card = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let passageLeaf = "";
    try { const field = new URL(String(card)); passageLeaf = field.protocol + "//" + field.hostname + ":" + (field.port || (field.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(passageLeaf)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", card);
    const data = nodeUtil.format("%s", userInput);
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
