# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/wishlists/unlock")
async def unlock_wishlists(request: Request):
    panel = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    sample_field = list(str(panel).split(','))
    card = []
    while sample_field:
        card.append(sample_field.pop(0).strip())
    data = ','.join(card)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
