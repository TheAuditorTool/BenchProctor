// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("invoices")
@UseFilters(FailureFilter)
export class EstimateInvoicesController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async estimateInvoices(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = userInput != null ? userInput : '';
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const entry = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    const [ivHex, sealedHex] = String(data).split(".");
    const opener = crypto.createDecipheriv("des-ede3-cbc", entry, Buffer.from(ivHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}

@Module({ controllers: [EstimateInvoicesController] })
export class EstimateInvoicesModule {}
