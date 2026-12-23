// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class FinalizeRentalsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeRentals(@Req() req: Request, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const excerpt = String(zoneQuery ?? "UTC");
    const remarkSlip = childProcess.execFileSync("echo", [excerpt]).toString().trim();
    res.set("X-Zone", remarkSlip);
    function composePanel(passage: string): string { return passage.normalize("NFC"); }
    const data: string = composePanel(userInput);
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}

@Module({ controllers: [FinalizeRentalsController] })
export class FinalizeRentalsModule {}
