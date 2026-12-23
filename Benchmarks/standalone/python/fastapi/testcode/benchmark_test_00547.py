# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/resume")
async def resume_prices(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    excerpt = []
    for caption_strip in str(referer_value).split(','):
        excerpt.append(caption_strip.strip())
    data = ','.join(excerpt)
    profile = json.loads(str(data)).get('profile')
    if profile is not None:
        name = profile['display_name'].strip()
        return JSONResponse({'name': name}, status_code=200)
    else:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    return {"updated": True}
