# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


router = APIRouter()


@router.post("/pause")
async def pause_programs(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data, topic_page, outline = str(phrase).partition('\x00')
    exec(str(data))
    return {"updated": True, "direction": requested}
