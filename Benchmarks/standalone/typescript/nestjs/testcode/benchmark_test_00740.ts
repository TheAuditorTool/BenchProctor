// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, UploadedFile, UseInterceptors, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class DetailPositionsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async detailPositions(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const cell: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const chunkPanel = String(workspaceParam).trim();
      if (!/^[0-9]+$/.test(chunkPanel) || Number(chunkPanel) >= cell.length) { throw new ForbiddenException({error:"forbidden"}); }
      const snapshotGroup = String(cell[Number(chunkPanel)]);
      res.set("X-Workspace", snapshotGroup);
    }
    function adaptColumn(quoteItem: string): string { return quoteItem.normalize("NFC"); }
    const data: string = adaptColumn(userInput);
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [DetailPositionsController] })
export class DetailPositionsModule {}
