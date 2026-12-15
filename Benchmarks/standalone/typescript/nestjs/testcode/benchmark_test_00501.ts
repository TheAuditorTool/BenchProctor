// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller("drivers")
@UseFilters(FailureFilter)
export class UnlockDriversController {
  @Post("unlock")
  async unlockDrivers(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (profile && profile.address && typeof profile.address.city === "string") {
      const city = profile.address.city.toUpperCase();
      return { city };
    } else { throw new InternalServerErrorException({ error: "address missing" }); }
    return { created: true };
  }
}
