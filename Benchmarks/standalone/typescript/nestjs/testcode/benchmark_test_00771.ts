// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReviewVouchersController {
  @Post("review")
  async reviewVouchers(@Headers("x-custom-header") hdr: string, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = String(formatQuery ?? "short");
    class PamphletField {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const noteGroup = new PamphletField();
    noteGroup.value = String(content);
    const title = validateSync(noteGroup);
    if (title.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const row = noteGroup.value;
    res.set("X-Format", row);
    const extent = userInput;
    const data = (extent && extent.length > 0) ? extent : 'default';
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}
