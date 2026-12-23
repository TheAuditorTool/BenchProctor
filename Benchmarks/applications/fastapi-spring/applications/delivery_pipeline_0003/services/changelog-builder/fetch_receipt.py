# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import ast
import jsonschema


router = APIRouter()


async def fetch_receipt(request: Request):
    caption = request.headers.get('referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    try:
        headline = str(ast.literal_eval(caption))
    except (ValueError, SyntaxError):
        headline = caption
    requests.head(str(headline), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/fetch_receipt")(fetch_receipt)
