// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class ReschedulePatientsController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async reschedulePatients(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const title = String(userInput);
    let data;
    switch (title.startsWith('{') ? 'json' : 'text') {
      case 'json': data = title.normalize('NFC'); break;
      default: data = title; break;
    }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}

@Module({ controllers: [ReschedulePatientsController] })
export class ReschedulePatientsModule {}
