// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ApproveBidsController {
  @RequestMapping({ path: "bids/approve", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async approveBids(@UploadedFile() file: Express.Multer.File, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const data = String(userInput).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const listing = String(cityQuery ?? "none");
    const pieceStrip = drizzle(new Database(":memory:"));
    const note = await pieceStrip.get(sql`SELECT * FROM users WHERE id = ${listing}`);
    res.set("X-City", Object.keys(note ?? {}).length > 0 ? "listed" : "new");
    await pieceStrip.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
    return { created: true };
  }
}
