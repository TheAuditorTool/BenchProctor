// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class ActivateStoresController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activateStores(@Req() req: Request, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const excerpt = String(audienceQuery ?? "all");
    const slotCard = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(excerpt));
    if (!slotCard.success) { throw new BadRequestException({error:"invalid"}); }
    const snapshot = slotCard.data;
    res.set("X-Audience", snapshot);
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + data + "']");
    return { found: userMatches.length > 0 };
  }
}

@Module({ controllers: [ActivateStoresController] })
export class ActivateStoresModule {}
