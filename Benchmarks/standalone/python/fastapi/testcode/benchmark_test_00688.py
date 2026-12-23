# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/schedule")
async def schedule_leads(request: Request):
    phrase = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = ','.join(map(str.strip, str(phrase).split(',')))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(listing_unit) <= 32 for listing_unit in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(status_code=302, headers={'Location': str(data)})
