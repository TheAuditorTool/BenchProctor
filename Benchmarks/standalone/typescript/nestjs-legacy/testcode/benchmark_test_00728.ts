// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller()
@UseFilters(FailureFilter)
export class ReassignContractsController {
  @RequestMapping({ path: "contracts/reassign", method: RequestMethod.POST })
  async reassignContracts(@Cookies("session_token") cookieToken: string, @Query("label") labelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = cookieToken || "";
    const portion = String(labelQuery ?? "daily");
    const pieceExtent = childProcess.execFileSync("echo", [portion]).toString().trim();
    res.set("X-Label", pieceExtent);
    const remark = String(userInput).split(',').filter((text) => text.length > 0);
    const data = remark.join(' ');
    const extent = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(data));
    if (!extent.success) { throw new BadRequestException({error:"invalid"}); }
    const extentGroup = extent.data;
    childProcess.spawnSync("sh", { input: "ls -l " + extentGroup, encoding: "utf8" });
    return { created: true };
  }
}
