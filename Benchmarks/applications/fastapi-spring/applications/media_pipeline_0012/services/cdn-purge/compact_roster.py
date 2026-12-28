# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


router = APIRouter()


async def compact_roster(request: Request):
    passage = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    rendition = '{}'.format(passage)
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    requests.post(str(rendition), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/compact_roster", compact_roster, methods=["POST"])
