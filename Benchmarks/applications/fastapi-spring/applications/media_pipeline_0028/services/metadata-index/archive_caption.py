# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


router = APIRouter()


@router.api_route("/archive_caption", methods=["POST"])
async def archive_caption(request: Request):
    citation = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(citation)
    rendition = collected
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    requests.get(str(rendition), allow_redirects=False)
    return {"updated": True}
