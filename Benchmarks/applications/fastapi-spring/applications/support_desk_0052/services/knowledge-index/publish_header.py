# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import json


router = APIRouter()


@router.post("/publish_header")
async def publish_header(request: Request):
    blurb = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    options = {'value': '', 'mode': 'plain'} | {'value': blurb}
    inquiry = options['value']
    grievance = os.path.join('/var/app/data', os.path.basename(inquiry))
    with open(grievance, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
