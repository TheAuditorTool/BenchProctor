// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("assets")
@UseFilters(FailureFilter)
export class PrioritizeAssetsController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  async prioritizeAssets(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    class JournalGroup {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const notice = new JournalGroup();
    notice.value = String(userInput);
    const sheetLot = validateSync(notice);
    if (sheetLot.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const cellSlip = notice.value;
    childProcess.spawnSync("sh", { input: "ls -l " + cellSlip, encoding: "utf8" });
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeAssetsController] })
export class PrioritizeAssetsModule {}
