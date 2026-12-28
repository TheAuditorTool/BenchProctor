// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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
export class NotifyTrainingsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async notifyTrainings(@UploadedFile() file: Express.Multer.File, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const content = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(content)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", content);
    const data = nodeUtil.format("%s", userInput);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
    return { created: true };
  }
}

@Module({ controllers: [NotifyTrainingsController] })
export class NotifyTrainingsModule {}
