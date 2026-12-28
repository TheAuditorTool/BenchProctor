// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "registrations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReassignRegistrationsController {
  @Post("reassign")
  @UseInterceptors(FileInterceptor("file"))
  async reassignRegistrations(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const fragment = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(fragment);
    const userInput = fragment.value;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const pieceStrip = new URLSearchParams(String(data)).get("token");
    if (pieceStrip === null) { throw new BadRequestException({ error: "token missing" }); }
    const token = pieceStrip.trim();
    return { token };
  }
}
