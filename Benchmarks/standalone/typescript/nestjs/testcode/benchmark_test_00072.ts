// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "itineraries", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockItinerariesController {
  @Post("unlock")
  @UseInterceptors(FileInterceptor("file"))
  async unlockItineraries(@UploadedFile() file: Express.Multer.File, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const title = String(audienceQuery ?? "all");
    const textSlip = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(title));
    if (!textSlip.success) { throw new BadRequestException({error:"invalid"}); }
    const part = textSlip.data;
    res.set("X-Audience", part);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    class AlbumSheet {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const stripBatch = new AlbumSheet();
    stripBatch.value = String(data);
    const subjectRow = validateSync(stripBatch);
    if (subjectRow.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const cardTile = stripBatch.value;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + cardTile + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
