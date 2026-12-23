# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/hold")
async def hold_categories(request: Request):
    panel = (await request.body()).decode('utf-8')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    notice_block = []
    for column in str(panel).split(','):
        notice_block.append(column.strip())
    data = ','.join(notice_block)
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "channel": requested}
