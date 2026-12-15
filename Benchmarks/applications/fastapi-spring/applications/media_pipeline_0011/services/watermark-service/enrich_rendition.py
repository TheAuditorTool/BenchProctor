# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


router = APIRouter()


async def enrich_rendition(request: Request):
    memo = (await request.form()).get('field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    parts = str(memo).split(',')
    rendition = ' '.join(parts)
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    requests.post(str(montage), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/enrich_rendition", enrich_rendition, methods=["POST"])
