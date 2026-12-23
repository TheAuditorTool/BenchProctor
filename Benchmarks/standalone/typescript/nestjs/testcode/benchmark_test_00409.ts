// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ShowWarehousesController {
  @RequestMapping({ path: "warehouses/show", method: RequestMethod.POST })
  async showWarehouses(@Query("id") id: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = id || "";
    const piece = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let paragraphPanel = "";
    try { const clause = new URL(String(piece)); paragraphPanel = clause.protocol + "//" + clause.hostname + ":" + (clause.port || (clause.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(paragraphPanel)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", piece);
    const part: string = String(userInput);
    const outline: string[] = [];
    let partCard = 0;
    while (partCard < part.length) { outline.push(part.slice(partCard, partCard + 4096)); partCard += 4096; }
    const data: string = outline.join('');
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    return res.redirect(303, String(data));
  }
}
