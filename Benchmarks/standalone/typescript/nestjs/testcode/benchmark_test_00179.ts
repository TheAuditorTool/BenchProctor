// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelContractsController {
  @Post()
  async cancelContracts(@Headers("x-custom-header") hdr: string, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const title = String(formatQuery ?? "short");
    class LogbookItem {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const segmentItem = new LogbookItem();
    segmentItem.value = String(title);
    const content = validateSync(segmentItem);
    if (content.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const part = segmentItem.value;
    res.set("X-Format", part);
    const elementSheet = userInput;
    const data = (elementSheet && elementSheet.length > 0) ? elementSheet : 'default';
    const summaryLot = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(data));
    if (!summaryLot.success) { throw new BadRequestException({error:"invalid"}); }
    const contentField = summaryLot.data;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + contentField + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}

@Module({ controllers: [CancelContractsController] })
export class CancelContractsModule {}
