// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller("rewards")
@UseFilters(FailureFilter)
export class BatchRewardsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchRewards(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const data = Buffer.from(userInput, "hex").toString();
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}

@Module({ controllers: [BatchRewardsController] })
export class BatchRewardsModule {}
