// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class ReassignVenuesController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignVenues(@Req() req: Request, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const section = String(tokenQuery ?? "");
    if (section) {
      res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(section)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    const [data] = String(userInput).split(',');
    res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [ReassignVenuesController] })
export class ReassignVenuesModule {}
