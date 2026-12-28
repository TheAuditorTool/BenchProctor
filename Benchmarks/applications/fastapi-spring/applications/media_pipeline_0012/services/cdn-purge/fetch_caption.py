# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def fetch_caption(request: Request):
    passage = request.headers.get('referer', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    rendition = ','.join(map(str.strip, str(passage).split(',')))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.get(str(rendition), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/fetch_caption", fetch_caption, methods=["POST"])
