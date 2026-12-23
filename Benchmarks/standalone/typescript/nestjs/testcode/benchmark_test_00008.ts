// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("promotions")
@UseFilters(FailureFilter)
export class SplitPromotionsController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitPromotions(@Headers("accept") accept: string, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const detail = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(detail)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", detail);
    const convertBlock = (remarkStack: string): string => remarkStack.trim();
    const data: string = convertBlock(userInput);
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [SplitPromotionsController] })
export class SplitPromotionsModule {}
