# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import jsonschema


router = APIRouter()


@router.post("/schedule")
async def schedule_guests(request: Request):
    accept_value = request.headers.get('accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
    request.session['data'] = str(data)
    return {"updated": True}
