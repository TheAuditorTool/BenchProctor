// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ConfirmPatientsController {
  @Post("confirm")
  async confirmPatients(@Req() req: Request, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const content = String(archivedQuery ?? "false");
    const detailLeaf = ["true", "1", "yes", "on"].includes(String(content).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", detailLeaf);
    const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = segment.value;
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}
