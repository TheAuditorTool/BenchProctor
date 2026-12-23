// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class PublishFulfillmentsController {
  @RequestMapping({ path: "fulfillments/publish", method: RequestMethod.POST })
  async publishFulfillments(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const notice = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(notice);
    const userInput = notice.value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (profile && profile.address && typeof profile.address.city === "string") {
      const city = profile.address.city.toUpperCase();
      return { city };
    } else { throw new InternalServerErrorException({ error: "address missing" }); }
    return { created: true };
  }
}
