// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CloseChannelsController {
  @Post()
  async closeChannels(@Headers("host") host: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = host || "";
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [CloseChannelsController] })
export class CloseChannelsModule {}
