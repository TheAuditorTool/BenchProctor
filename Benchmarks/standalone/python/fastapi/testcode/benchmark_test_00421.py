# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


@router.post("/menus/unlock")
async def unlock_menus(request: Request):
    card = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    collect_column = lambda detail_column: detail_column.strip()
    data = collect_column(card)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
