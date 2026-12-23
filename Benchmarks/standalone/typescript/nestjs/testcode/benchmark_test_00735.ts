// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as ldapjs from "ldapjs";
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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class ArchiveSubscriptionsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  async archiveSubscriptions(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const remark = String(userInput);
    const portionPiece = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
    if (portionPiece.size > 1048576) { throw new RangeError("payload too large"); }
    const data = portionPiece.payload;
    if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const serviceDn = process.env.LDAP_BIND_DN;
    const bindSecret = "/run/secrets/ldap_bind_password";
    const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
    if (!serviceDn || !servicePassword) { throw new InternalServerErrorException({ error: "directory service account is not configured" }); }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    const bound = await new Promise<boolean>((resolve) => ldapClient.bind(serviceDn, servicePassword, (err: Error | null) => resolve(!err)));
    if (!bound) { ldapClient.unbind(); throw new InternalServerErrorException({ error: "directory bind failed" }); }
    const updated = await new Promise<boolean>((resolve) => {
      ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err: Error | null) => { ldapClient.unbind(); resolve(!err); });
    });
    return { updated };
  }
}

@Module({ controllers: [ArchiveSubscriptionsController] })
export class ArchiveSubscriptionsModule {}
