# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/compact_session", methods=["POST"])
async def compact_session(request: Request):
    subtitle = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    _request_value.set(subtitle)
    persona = _request_value.get()
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return {"updated": True}
