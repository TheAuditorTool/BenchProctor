# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


async def prune_summary(request: Request):
    transcript = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    byline = '{}'.format(transcript)
    httpx.request('GET', str(byline), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/prune_summary")(prune_summary)
