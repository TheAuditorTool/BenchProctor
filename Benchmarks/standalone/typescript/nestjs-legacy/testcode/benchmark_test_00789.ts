// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("reservations")
@UseFilters(FailureFilter)
export class ReopenReservationsController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  async reopenReservations(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const checkedPath = "/var/app/data/" + path.basename(userInput);
    fs.writeFileSync(checkedPath, "data");
    return { created: true };
  }
}

@Module({ controllers: [ReopenReservationsController] })
export class ReopenReservationsModule {}
