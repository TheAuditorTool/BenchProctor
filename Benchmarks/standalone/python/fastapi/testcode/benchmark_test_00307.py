# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/surveys/finalize")
async def finalize_surveys(request: Request):
    field = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = ' '.join(str(field).split())
    caption_panel = re.match(r'^[^@]+@([^@]+)$', str(data))
    subject = caption_panel.group(1)
    return JSONResponse({'domain': subject}, status_code=200)
