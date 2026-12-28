// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller("allocations")
@UseFilters(FailureFilter)
export class LockAllocationsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async lockAllocations(@UploadedFile() file: Express.Multer.File, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(audienceQuery ?? "all");
    const listingEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(row));
    if (!listingEntry.success) { throw new BadRequestException({error:"invalid"}); }
    const title = listingEntry.data;
    res.set("X-Audience", title);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}

@Module({ controllers: [LockAllocationsController] })
export class LockAllocationsModule {}
