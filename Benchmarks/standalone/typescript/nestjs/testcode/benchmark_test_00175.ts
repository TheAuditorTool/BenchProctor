// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class ApprovePositionsController {
  @RequestMapping({ path: "positions/approve", method: RequestMethod.POST })
  async approvePositions(@Body("field") field: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const slot = String(compactQuery ?? "false");
    const detailItem = ["true", "1", "yes", "on"].includes(String(slot).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", detailItem);
    function adaptGroup(caption: string): string { return caption.normalize("NFC"); }
    const data: string = adaptGroup(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
