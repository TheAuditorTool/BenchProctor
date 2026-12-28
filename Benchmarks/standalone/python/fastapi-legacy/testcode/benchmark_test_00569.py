# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/review")
async def review_invoices(request: Request):
    quote_lot = ((await request.form()).getlist('tags') or [''])[0]
    text = {'value': quote_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text)
    quote_lot = text['value']
    data = [sentence for sentence in [quote_lot, None] if sentence is not None][0]
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
