# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


async def annotate_policy(request: Request):
    transcript = request.headers.get('accept', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    backorder, _sep, _rest = str(transcript).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(backorder), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/annotate_policy")(annotate_policy)
