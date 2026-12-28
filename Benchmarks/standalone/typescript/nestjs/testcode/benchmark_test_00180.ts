// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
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
export class PrioritizePatientsController {
  @RequestMapping({ path: "patients/prioritize", method: RequestMethod.POST })
  async prioritizePatients(@Req() req: Request, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const memo = String(tokenQuery ?? "");
    if (memo) {
      res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(memo)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    const [data] = String(userInput).split(',');
    res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
