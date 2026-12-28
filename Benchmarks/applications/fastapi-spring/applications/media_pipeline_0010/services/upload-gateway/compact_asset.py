# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

router = APIRouter()


@router.api_route("/compact_asset", methods=["POST"])
async def compact_asset(request: Request):
    phrase = (await request.json()).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    rendition = trim_value(phrase)
    httpx.request('GET', str(rendition), follow_redirects=False, timeout=5)
    return {"updated": True}
