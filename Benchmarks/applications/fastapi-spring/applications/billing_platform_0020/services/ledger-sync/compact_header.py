# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
import json


router = APIRouter()


@router.api_route("/compact_header", methods=["POST"])
async def compact_header(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    remittance = '{}'.format(phrase)
    with open('/var/app/data/' + str(remittance), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
