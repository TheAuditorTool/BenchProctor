// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("pickups")
@UseFilters(FailureFilter)
export class ReservePickupsController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reservePickups(@Body("variables") vars: { input?: string }, @Query("skin") skinQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const skinParam = String(skinQuery ?? "config.json");
    const sentence = new Set(["config.json", "index.html", "readme.md"]);
    if (!sentence.has(skinParam)) { throw new ForbiddenException({error:"forbidden"}); }
    const portionColumn = "/var/app/data/" + skinParam;
    res.set("X-Skin", fs.existsSync(portionColumn) ? "custom" : "standard");
    const snapshot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = snapshot.value;
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ReservePickupsController] })
export class ReservePickupsModule {}
