// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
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

@Controller("channels")
@UseFilters(FailureFilter)
export class CloseChannelsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeChannels(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const processed = destinations.get(String(data));
    if (processed === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(processed)).hostname);
    return { created: true };
  }
}

@Module({ controllers: [CloseChannelsController] })
export class CloseChannelsModule {}
