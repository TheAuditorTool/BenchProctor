# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import jsonschema


router = APIRouter()


async def normalize_window(request: Request):
    summary = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    parts = str(summary).split(',')
    restock = ' '.join(parts)
    httpx.request('GET', str(restock), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/normalize_window", normalize_window, methods=["POST"])
