// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("collections")
@UseFilters(FailureFilter)
export class PlanCollectionsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planCollections(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    const entropyArray = crypto.getRandomValues(new Uint8Array(16));
    const entropyBytes = Buffer.from(entropyArray);
    const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PlanCollectionsController] })
export class PlanCollectionsModule {}
