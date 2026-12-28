// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class TransferToursController {
  @Post("transfer")
  async transferTours(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const snapshotPiece: string[] = [];
    snapshotPiece.push(String(userInput));
    const data = snapshotPiece.join("");
    class ChronicleCard {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const cellCard = new ChronicleCard();
    cellCard.value = String(data);
    const headingSlip = validateSync(cellCard);
    if (headingSlip.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const extentUnit = cellCard.value;
    req.app.locals.announcement = String(extentUnit);
    return { created: true };
  }
}
