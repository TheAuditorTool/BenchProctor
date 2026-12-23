# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import re
import jsonschema


router = APIRouter()


async def enrich_canary(request: Request):
    caption = request.headers.get('referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    headline = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    headline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(headline), '')
    requests.get(str(headline), allow_redirects=False)
    return {"updated": True}


router.post("/enrich_canary")(enrich_canary)
