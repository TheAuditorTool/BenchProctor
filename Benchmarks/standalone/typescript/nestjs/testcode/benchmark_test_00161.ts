// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as ldapjs from "ldapjs";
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

@Controller("leads")
@UseFilters(FailureFilter)
export class PrioritizeLeadsController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async prioritizeLeads(@UploadedFile() file: Express.Multer.File, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const part = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(part))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", part);
    const slotBatch: string = String(userInput);
    const postingPiece: string[] = [];
    let portionRow = 0;
    while (portionRow < slotBatch.length) { postingPiece.push(slotBatch.slice(portionRow, portionRow + 4096)); portionRow += 4096; }
    const data: string = postingPiece.join('');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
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

@Module({ controllers: [PrioritizeLeadsController] })
export class PrioritizeLeadsModule {}
