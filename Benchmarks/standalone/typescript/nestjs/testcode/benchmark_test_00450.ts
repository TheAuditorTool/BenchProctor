// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("shifts")
@UseFilters(FailureFilter)
export class ReconcileShiftsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcileShifts(@Headers("user-agent") ua: string, @Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).replace(/\u0000/g, "");
    const topic = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    const noticeStack = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(topic);
    res.set("X-Owner", Object.keys(noticeStack ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
    return { created: true };
  }
}

@Module({ controllers: [ReconcileShiftsController] })
export class ReconcileShiftsModule {}
