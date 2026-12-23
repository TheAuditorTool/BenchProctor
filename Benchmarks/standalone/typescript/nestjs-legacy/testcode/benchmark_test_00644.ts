// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tasks")
@UseFilters(FailureFilter)
export class PlanTasksController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async planTasks(@UploadedFile() file: Express.Multer.File, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const sheet = String(cityQuery ?? "none");
    const subjectTile = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await subjectTile.initialize();
    const note = await subjectTile.query("SELECT * FROM users WHERE id = ?", [sheet]);
    res.set("X-City", Object.keys(note ?? {}).length > 0 ? "listed" : "new");
    await subjectTile.query("SELECT * FROM users WHERE id = '" + data + "'");
    return { created: true };
  }
}

@Module({ controllers: [PlanTasksController] })
export class PlanTasksModule {}
