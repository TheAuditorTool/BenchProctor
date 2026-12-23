// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";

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
export class ArchiveMenusController {
  @RequestMapping({ path: "menus/archive", method: RequestMethod.POST })
  async archiveMenus(@Body("field") field: string, @Query("team") teamQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const [data] = String(userInput).split(',');
    const segment = String(teamQuery ?? "none");
    const columnBatch = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const sample = await columnBatch.raw("SELECT * FROM users ORDER BY ??", [segment]);
    res.set("X-Team", Object.keys(sample ?? {}).length > 0 ? "listed" : "new");
    await columnBatch.raw("SELECT * FROM users WHERE id = ?", [data]);
    return { created: true };
  }
}
