// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("memberships")
@UseFilters(FailureFilter)
export class PlanMembershipsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planMemberships(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const note = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
    const userInput = note.value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }
}

@Module({ controllers: [PlanMembershipsController] })
export class PlanMembershipsModule {}
