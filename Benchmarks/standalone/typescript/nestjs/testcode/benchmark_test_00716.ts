// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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

@Controller("branches")
@UseFilters(FailureFilter)
export class SuspendBranchesController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  async suspendBranches(@Headers("authorization") basicAuth: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const title = String(timezoneQuery ?? "UTC");
    const entryCard = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(title));
    if (!entryCard.success) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = entryCard.data;
    res.set("X-Timezone", excerpt);
    const part = userInput;
    const data = (part && part.length > 0) ? part : 'default';
    childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [SuspendBranchesController] })
export class SuspendBranchesModule {}
