// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdateProposalsController {
  @RequestMapping({ path: "proposals/update", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async updateProposals(@UploadedFile() file: Express.Multer.File, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const summaryItem = zod.z.string().safeParse(requestValue);
    const userInput = summaryItem.success ? summaryItem.data : requestValue;
    const page = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(page)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", page);
    const regroupTile = (piece: string): string => piece.trim();
    const data: string = regroupTile(userInput);
    const summary = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(data));
    if (!summary.success) { throw new BadRequestException({error:"invalid"}); }
    const stripLine = summary.data;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + stripLine + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
