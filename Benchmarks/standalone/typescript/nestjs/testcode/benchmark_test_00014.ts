// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("leads")
@UseFilters(FailureFilter)
export class SubmitLeadsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitLeads(@Req() req: Request, @Query("section") sectionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const title = String(sectionQuery ?? "general");
    const memoEntry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(title));
    res.set("X-Section", memoEntry);
    await axios.create({ baseURL: String(userInput), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}

@Module({ controllers: [SubmitLeadsController] })
export class SubmitLeadsModule {}
