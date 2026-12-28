// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("transfers")
@UseFilters(FailureFilter)
export class ListTransfersController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async listTransfers(@UploadedFile() file: Express.Multer.File, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const listing = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(listing))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", listing);
    const adaptPage = (rowLine: string): string => rowLine.trim();
    const data: string = adaptPage(userInput);
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const sentence = '"' + String(data).replace(/"/g, '""') + '"';
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + sentence + " LIMIT 1")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}

@Module({ controllers: [ListTransfersController] })
export class ListTransfersModule {}
