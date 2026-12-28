# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


async def enrich_stream(request: Request):
    tagline = request.headers.get('referer', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    rendition = '{}'.format(tagline)
    os.system('echo ' + str(rendition))
    return {"updated": True}


router.post("/enrich_stream")(enrich_stream)
