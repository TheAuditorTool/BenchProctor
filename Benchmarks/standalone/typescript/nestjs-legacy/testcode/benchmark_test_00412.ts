// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller("proposals")
@UseFilters(FailureFilter)
export class UnlockProposalsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockProposals(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = Buffer.from(userInput, "base64").toString();
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [UnlockProposalsController] })
export class UnlockProposalsModule {}
