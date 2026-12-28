// SPDX-License-Identifier: Apache-2.0
import { Controller, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataTypes, Sequelize } from "sequelize";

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
export class RankRostersController {
  @RequestMapping({ path: "rosters/rank", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async rankRosters(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const data = `${userInput}`;
    const page = new Sequelize("sqlite::memory:", { logging: false });
    const JournalRecord = page.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const slotGroup = (await JournalRecord.findByPk(parseInt(String(data), 10)));
    if (!slotGroup) { throw new NotFoundException({ error: "account not found" }); }
    const outlineRow = slotGroup.get("name");
    return { name: outlineRow };
  }
}
