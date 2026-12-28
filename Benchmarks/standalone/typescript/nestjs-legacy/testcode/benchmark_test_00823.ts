// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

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
export class TrackPositionsController {
  @Post()
  async trackPositions(@Req() req: Request, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const segment = String(archivedQuery ?? "false");
    const listingPiece = ["true", "1", "yes", "on"].includes(String(segment).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", listingPiece);
    const blockLeaf = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = blockLeaf.value;
    const draftPage = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    Logger.log("user action: " + String(draftPage), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [TrackPositionsController] })
export class TrackPositionsModule {}
