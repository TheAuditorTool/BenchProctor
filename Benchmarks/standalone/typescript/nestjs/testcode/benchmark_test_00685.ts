// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class CloseSubscriptionsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeSubscriptions(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (!profile || !profile.address || typeof profile.address.city !== "string") { throw new InternalServerErrorException({ error: "address missing" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }
}

@Module({ controllers: [CloseSubscriptionsController] })
export class CloseSubscriptionsModule {}
