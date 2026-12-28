# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def validate_digest(request: Request):
    phrase = (await request.body()).decode('utf-8')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    byline = '{}'.format(phrase)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", byline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(byline))
    return {"updated": True}


router.add_api_route("/validate_digest", validate_digest, methods=["POST"])
