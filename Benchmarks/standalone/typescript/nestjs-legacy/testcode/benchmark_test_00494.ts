// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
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

@Controller("batches")
@UseFilters(FailureFilter)
export class PlanBatchesController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planBatches(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const sentence: string[] = [];
    const collectCard = (itemRow: string): void => { sentence.push(itemRow); };
    String(userInput).split("\n").forEach(collectCard);
    const data: string = sentence.join("\n");
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + data + "']");
    return { found: userMatches.length > 0 };
  }
}

@Module({ controllers: [PlanBatchesController] })
export class PlanBatchesModule {}
