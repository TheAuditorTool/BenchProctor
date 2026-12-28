# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def summarize_record(request: Request):
    paragraph = (await request.json()).get('payload', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    persona = str(paragraph).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(persona)).read()
    return {"updated": True}


router.post("/summarize_record")(summarize_record)
