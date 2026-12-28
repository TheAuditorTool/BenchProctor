// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class ActivateAddressesController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activateAddresses(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const partCard = String(userInput);
    let data;
    switch (partCard.startsWith('{') ? 'json' : 'text') {
      case 'json': data = partCard.normalize('NFC'); break;
      default: data = partCard; break;
    }
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const portionPiece = dgram.createSocket("udp4");
    portionPiece.send("ping", 514, new URL(String(data)).hostname, () => portionPiece.close());
    return { created: true };
  }
}

@Module({ controllers: [ActivateAddressesController] })
export class ActivateAddressesModule {}
