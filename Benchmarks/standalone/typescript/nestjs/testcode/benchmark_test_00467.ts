// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "trips", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreTripsController {
  @Post("restore")
  async restoreTrips(@Body("field") field: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const sheet = String(compactQuery ?? "false");
    const pageStack = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", pageStack);
    function adaptLeaf(slot: string): string { return slot.normalize("NFC"); }
    const data: string = adaptLeaf(userInput);
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
