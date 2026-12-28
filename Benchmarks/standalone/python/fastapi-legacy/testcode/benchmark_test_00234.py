# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.post("/programs/settle")
async def settle_programs(request: Request):
    text = request.query_params.get('id', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    adapt_stack = lambda paragraph_sheet: paragraph_sheet.strip()
    data = adapt_stack(text)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return {"updated": True}
