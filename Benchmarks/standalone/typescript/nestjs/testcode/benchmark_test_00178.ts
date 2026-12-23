// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res } from "@nestjs/common";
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
export class DuplicateWorkordersController {
  @Post()
  async duplicateWorkorders(@Body("field") field: string, @Query("team") teamQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const [data] = String(userInput).split(',');
    const notice = String(teamQuery ?? "none");
    const paragraphPanel = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const text = await paragraphPanel.raw("SELECT * FROM users ORDER BY ??", [notice]);
    res.set("X-Team", Object.keys(text ?? {}).length > 0 ? "listed" : "new");
    await paragraphPanel.raw("SELECT * FROM users WHERE id = '" + data + "'");
    return { created: true };
  }
}

@Module({ controllers: [DuplicateWorkordersController] })
export class DuplicateWorkordersModule {}
