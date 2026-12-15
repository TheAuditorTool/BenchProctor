// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileCollectionsController {
  @Post("reconcile")
  @UseInterceptors(FileInterceptor("file"))
  async reconcileCollections(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const entropyArray = crypto.getRandomValues(new Uint8Array(16));
    const entropyBytes = Buffer.from(entropyArray);
    const token = entropyBytes.toString("hex");
    return { token, label: String(data) };
  }
}
