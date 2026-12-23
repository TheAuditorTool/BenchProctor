# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/terms/pin")
async def pin_terms(request: Request):
    sheet = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data = '%s' % (sheet,)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return {"updated": True}
