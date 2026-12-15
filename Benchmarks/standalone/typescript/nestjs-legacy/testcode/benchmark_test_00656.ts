// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class PauseTripsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async pauseTrips(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    if (row) {
      const value = (row as any).name;
      return { name: value };
    } else { throw new NotFoundException({error:"not found"}); }
    return { created: true };
  }
}

@Module({ controllers: [PauseTripsController] })
export class PauseTripsModule {}
