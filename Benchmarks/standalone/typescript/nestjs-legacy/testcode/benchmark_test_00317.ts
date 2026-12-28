// SPDX-License-Identifier: Apache-2.0
import { Controller, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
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
export class PublishAllocationsController {
  @RequestMapping({ path: "allocations/publish", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async publishAllocations(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const data = `${userInput}`;
    const piece = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const snapshotTile = (await piece.select("name").from("users").where({ id: parseInt(String(data), 10) }).first())!.name;
    return { name: snapshotTile };
  }
}
