# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/audit_syndication", methods=["POST"])
async def audit_syndication(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(synopsis)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(synopsis), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
