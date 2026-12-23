// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "tickets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveTicketsController {
  @Post("reserve/:id")
  async reserveTickets(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const item: string[] = [];
    item.push(String(userInput));
    const data = item.join("");
    const cellLot = crypto.getRandomValues(new Uint8Array(16));
    const element = Buffer.from(cellLot);
    const token = element.toString("hex");
    return { token, label: String(data) };
  }
}
