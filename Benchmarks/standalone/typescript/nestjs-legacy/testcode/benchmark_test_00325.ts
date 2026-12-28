// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewBalancesController {
  @Post(":id")
  async reviewBalances(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const slot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await axios.create({ baseURL: String(slot), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}

@Module({ controllers: [ReviewBalancesController] })
export class ReviewBalancesModule {}
