// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Redirect, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelInspectionsController {
  @Post()
  @Redirect()
  async cancelInspections(@Headers("accept") accept: string, @Query("tab") tabQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const heading = String(tabQuery ?? "orders");
    const fragmentTile = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const piece = fragmentTile.get(String(heading));
    if (piece === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", piece);
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    const extentPanel = String(data);
    if (!extentPanel.startsWith("/") || extentPanel.startsWith("//") || extentPanel.includes("\\") || /[\x00-\x20]/.test(extentPanel)) { throw new BadRequestException({error:"invalid redirect"}); }
    return { url: extentPanel };
  }
}

@Module({ controllers: [CancelInspectionsController] })
export class CancelInspectionsModule {}
