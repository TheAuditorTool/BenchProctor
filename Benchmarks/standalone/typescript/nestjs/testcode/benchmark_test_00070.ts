// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class ReserveWishlistsController {
  @Post()
  async reserveWishlists(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const chunk = String(userInput).split(',').filter((stripBatch) => stripBatch.length > 0);
    const data = chunk.join(' ');
    const segment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const slot = crypto.getRandomValues(new Uint8Array(16));
    const posting = Buffer.from(slot);
    const token = Array.from(posting, (extentPage: number) => segment[extentPage % segment.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ReserveWishlistsController] })
export class ReserveWishlistsModule {}
