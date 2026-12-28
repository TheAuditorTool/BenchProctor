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

@Controller("discounts")
@UseFilters(FailureFilter)
export class ReconcileDiscountsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async reconcileDiscounts(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const caption = String(rangeQuery ?? "own");
    if (caption === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", caption === "all" ? "all" : "own");
    const data = [String(userInput), ""].filter((captionPart) => captionPart.length > 0)[0] ?? "";
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [ReconcileDiscountsController] })
export class ReconcileDiscountsModule {}
