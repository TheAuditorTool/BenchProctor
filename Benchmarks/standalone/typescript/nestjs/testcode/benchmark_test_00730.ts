// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("warranties")
@UseFilters(FailureFilter)
export class RankWarrantiesController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankWarranties(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const [data] = String(userInput).split(',');
    class VolumeExtent {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const row = new VolumeExtent();
    row.value = String(data);
    const captionField = validateSync(row);
    if (captionField.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const part = row.value;
    const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + part + "))");
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}

@Module({ controllers: [RankWarrantiesController] })
export class RankWarrantiesModule {}
