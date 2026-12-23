# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import ast
import jsonschema


router = APIRouter()


@router.post("/verify_config")
async def verify_config(request: Request):
    paragraph = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    try:
        arrears = str(ast.literal_eval(paragraph))
    except (ValueError, SyntaxError):
        arrears = paragraph
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    arrears = destinations.get(str(arrears), 'https://status.pycdn.io/health')
    requests.head(str(arrears), allow_redirects=False, timeout=5)
    return {"updated": True}
