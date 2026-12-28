# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/track")
async def track_trips(request: Request):
    element_unit = request.cookies.get('session_token', '')
    _request_doc = {'value': element_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element_unit = _request_doc['value']
    data = ' '.join(str(element_unit).split())
    documents = [json.loads(content_sheet) for content_sheet in str(data).splitlines() if content_sheet.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
