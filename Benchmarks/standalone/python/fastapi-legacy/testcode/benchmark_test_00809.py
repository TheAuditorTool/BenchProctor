# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/shipments/merge")
async def merge_shipments(request: Request):
    text = ((await request.form()).getlist('tags') or [''])[0]
    slot_batch = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot_batch)
    text = slot_batch['value']
    data = [card for card in [text, None] if card is not None][0]
    settings = json.loads(str(data)) or {}
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
