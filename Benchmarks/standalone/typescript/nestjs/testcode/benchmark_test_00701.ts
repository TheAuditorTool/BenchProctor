// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class ReassignArticlesController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignArticles(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = [String(userInput), ""].filter((sample) => sample.length > 0)[0] ?? "";
    const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
    return { token };
  }
}

@Module({ controllers: [ReassignArticlesController] })
export class ReassignArticlesModule {}
