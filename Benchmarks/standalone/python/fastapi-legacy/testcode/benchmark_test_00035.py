# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/facilities/assign/{id:path}")
async def assign_facilities(request: Request, id: str):
    fragment = id
    portion_card = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(portion_card)
    fragment = portion_card['value']
    data = unquote(fragment)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
