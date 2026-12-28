// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class FinalizeDriversController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeDrivers(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const userInput = cookieToken || "";
    const data = Buffer.from(userInput, "hex").toString();
    if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + data + "']");
    return { found: userMatches.length > 0 };
  }
}

@Module({ controllers: [FinalizeDriversController] })
export class FinalizeDriversModule {}
