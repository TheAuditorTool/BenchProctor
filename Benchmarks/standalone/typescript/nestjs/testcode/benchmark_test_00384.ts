// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class ReopenPortfoliosController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async reopenPortfolios(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const strip = String(rangeQuery ?? "own");
    if (strip === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", strip === "all" ? "all" : "own");
    const data = [String(userInput), ""].filter((headingTile) => headingTile.length > 0)[0] ?? "";
    const cell: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const posting = String(data).trim();
    if (!/^[0-9]+$/.test(posting) || Number(posting) >= cell.length) { throw new ForbiddenException({error:"forbidden"}); }
    const tileStrip = String(cell[Number(posting)]);
    const recordId = Number.parseInt(String(tileStrip), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [ReopenPortfoliosController] })
export class ReopenPortfoliosModule {}
