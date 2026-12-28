// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, UploadedFile, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller({ path: "promotions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailPromotionsController {
  @Post("detail")
  @UseInterceptors(FileInterceptor("file"))
  async detailPromotions(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const cell: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const stripItem = String(workspaceParam).trim();
      if (!/^[0-9]+$/.test(stripItem) || Number(stripItem) >= cell.length) { throw new ForbiddenException({error:"forbidden"}); }
      const posting = String(cell[Number(stripItem)]);
      res.set("X-Workspace", posting);
    }
    function recastRow(caption: string): string { return caption.normalize("NFC"); }
    const data: string = recastRow(userInput);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
