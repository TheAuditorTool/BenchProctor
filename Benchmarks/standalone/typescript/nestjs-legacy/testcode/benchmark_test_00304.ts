// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ApproveCarriersController {
  @RequestMapping({ path: "carriers/approve", method: RequestMethod.POST })
  async approveCarriers(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const panel = String(userInput).split(',').filter((detailLeaf) => detailLeaf.length > 0);
    const data = panel.join(' ');
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    const listing = '"' + String(data).replace(/"/g, '""') + '"';
    appDb.exec("UPDATE users SET locked = 1 WHERE " + listing + " = 1; ANALYZE users;");
    return { created: true };
  }
}
