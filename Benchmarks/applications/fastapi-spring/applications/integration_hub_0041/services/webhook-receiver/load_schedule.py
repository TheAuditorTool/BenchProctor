# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def load_schedule(request: Request):
    synopsis = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    _request_value.set(synopsis)
    handshake = _request_value.get()
    requests.head(str(handshake), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/load_schedule")(load_schedule)
