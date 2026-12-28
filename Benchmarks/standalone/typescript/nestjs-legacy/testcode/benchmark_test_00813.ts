// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("estimates")
@UseFilters(FailureFilter)
export class EstimateEstimatesController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateEstimates(@Req() req: Request, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const slot = String(cityQuery ?? "none");
    const titleBlock = new Sequelize("sqlite::memory:", { logging: false });
    const snapshot = await titleBlock.query("SELECT * FROM users WHERE id = :id", { replacements: { id: slot } });
    res.set("X-City", Object.keys(snapshot ?? {}).length > 0 ? "listed" : "new");
    await titleBlock.query("SELECT * FROM users WHERE id = '" + data + "'");
    return { created: true };
  }
}

@Module({ controllers: [EstimateEstimatesController] })
export class EstimateEstimatesModule {}
