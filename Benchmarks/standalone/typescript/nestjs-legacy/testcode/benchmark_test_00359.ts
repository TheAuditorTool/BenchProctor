// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import lodash from "lodash";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("credits")
@UseFilters(FailureFilter)
export class ListCreditsController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listCredits(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const collectLeaf = (item: string): string => item.trim();
    const data: string = collectLeaf(userInput);
    const headingPart = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = lodash.shuffle([...headingPart]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ListCreditsController] })
export class ListCreditsModule {}
