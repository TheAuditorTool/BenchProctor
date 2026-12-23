# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/allocations/pin", methods=["POST"])
async def pin_allocations(request: Request):
    quote = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = [caption_slip for caption_slip in [quote, None] if caption_slip is not None][0]
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(chunk) <= 32 for chunk in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
