# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema


router = APIRouter()


@router.post("/accounts/extend")
async def extend_accounts(request: Request):
    cell = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    present_tile = lambda paragraph_sheet: paragraph_sheet.strip()
    data = present_tile(cell)
    request.session['data'] = str(data)
    return {"updated": True}
