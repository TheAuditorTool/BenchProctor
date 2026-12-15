# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.post("/rotate_window")
async def rotate_window(request: Request):
    notice = request.headers.get('referer', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(notice)
    restock = collected
    requests.head(str(restock), allow_redirects=False, timeout=5)
    return {"updated": True}
