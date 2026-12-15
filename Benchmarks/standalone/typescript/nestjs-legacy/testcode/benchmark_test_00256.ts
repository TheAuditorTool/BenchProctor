// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { createClient } from "redis";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("collections")
@UseFilters(FailureFilter)
export class UnlockCollectionsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockCollections(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(processed));
    return { created: true };
  }
}

@Module({ controllers: [UnlockCollectionsController] })
export class UnlockCollectionsModule {}
