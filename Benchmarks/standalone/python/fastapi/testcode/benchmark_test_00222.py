# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/notify")
async def notify_rentals(request: Request):
    card_lot = request.query_params.get('id', '')
    _request_doc = {'value': card_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card_lot = _request_doc['value']
    try:
        data = json.loads(card_lot).get('value', card_lot)
    except (json.JSONDecodeError, AttributeError):
        data = card_lot
    item_panel = yaml.safe_load(data)
    return JSONResponse({'parsed': str(item_panel)}, status_code=200)
