// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Script } from "node:vm";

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
export class UnlockPackagesController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockPackages(@Headers("authorization") basicAuth: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunkPanel = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(chunkPanel))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", chunkPanel);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (runtimeFault) { data = userInput; }
    const outlineLeaf = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Script(String(outlineLeaf)).runInNewContext({ Math });
    return { created: true };
  }
}

@Module({ controllers: [UnlockPackagesController] })
export class UnlockPackagesModule {}
