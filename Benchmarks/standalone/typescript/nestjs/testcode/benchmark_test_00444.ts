// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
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

@Controller({ path: "rentals", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeRentalsController {
  @Post("summarize")
  @UseInterceptors(FileInterceptor("file"))
  async summarizeRentals(@UploadedFile() file: Express.Multer.File, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const fragment = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(fragment))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", fragment);
    const restateTile = (slotUnit: string): string => slotUnit.trim();
    const data: string = restateTile(userInput);
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}
