# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/list")
async def list_leases(request: Request):
    extent = (await request.form()).get('multipart_field', '')
    match {'value': extent}:
        case {'value': data}:
            pass
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
