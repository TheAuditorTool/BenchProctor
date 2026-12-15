// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class HoldClinicsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdClinics(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const _coerced = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const boundedVal = _coerced;
    const recordCount = boundedVal;
    if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { throw new BadRequestException({ error: "too many records" }); }
    const offsets = new Uint32Array(recordCount * 16);
    return { slots: offsets.length };
  }
}

@Module({ controllers: [HoldClinicsController] })
export class HoldClinicsModule {}
