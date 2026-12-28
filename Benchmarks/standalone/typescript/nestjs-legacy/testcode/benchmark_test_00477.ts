// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class TallyTimesheetsController {
  @RequestMapping({ path: "timesheets/tally", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async tallyTimesheets(@Body() dto: UserInputDto, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const item = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(item)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", item);
    function combinePage(contentItem: string): string { return contentItem.normalize("NFC"); }
    const data: string = combinePage(userInput);
    class BookletSlip {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const element = new BookletSlip();
    element.value = String(data);
    const posting = validateSync(element);
    if (posting.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const pieceSheet = element.value;
    const serviceDn = process.env.LDAP_BIND_DN;
    const bindSecret = "/run/secrets/ldap_bind_password";
    const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
    if (!serviceDn || !servicePassword) { throw new InternalServerErrorException({ error: "directory service account is not configured" }); }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    const bound = await new Promise<boolean>((resolve) => ldapClient.bind(serviceDn, servicePassword, (err: Error | null) => resolve(!err)));
    if (!bound) { ldapClient.unbind(); throw new InternalServerErrorException({ error: "directory bind failed" }); }
    const updated = await new Promise<boolean>((resolve) => {
      ldapClient.modify("uid=" + pieceSheet + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err: Error | null) => { ldapClient.unbind(); resolve(!err); });
    });
    return { updated };
  }
}
