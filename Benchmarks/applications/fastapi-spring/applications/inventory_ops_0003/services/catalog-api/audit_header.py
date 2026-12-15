# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
import json


router = APIRouter()


@router.post("/audit_header")
async def audit_header(request: Request):
    notice = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    restock = str(notice).replace('\x00', '')
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
