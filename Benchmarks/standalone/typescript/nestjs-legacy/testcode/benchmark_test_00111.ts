// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("reservations")
@UseFilters(FailureFilter)
export class UnlockReservationsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockReservations(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    fs.createReadStream("/var/app/data/" + processed).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [UnlockReservationsController] })
export class UnlockReservationsModule {}
