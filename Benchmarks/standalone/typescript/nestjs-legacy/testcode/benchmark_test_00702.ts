// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { serialize } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("assets")
@UseFilters(FailureFilter)
export class SummarizeAssetsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeAssets(@Headers("authorization") auth: string, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const languageParam = String(languageQuery ?? "en");
    res.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const data = Buffer.from(userInput, "hex").toString();
    res.append(
      "Set-Cookie",
      serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}

@Module({ controllers: [SummarizeAssetsController] })
export class SummarizeAssetsModule {}
