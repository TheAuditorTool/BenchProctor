// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "reviews", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RescheduleReviewsController {
  @Post("reschedule")
  async rescheduleReviews(@Headers("origin") origin: string): Promise<unknown> {
    const userInput = origin || "";
    const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = excerpt.value;
    class VolumeField {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const elementStrip = new VolumeField();
    elementStrip.value = String(data);
    const section = validateSync(elementStrip);
    if (section.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const remark = elementStrip.value;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + remark + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
