# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


router = APIRouter()


@router.post("/warehouses/unlock")
async def unlock_warehouses(request: Request):
    requested = request.query_params.get('area', 'orders')
    chunk = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = chunk.get(str(requested), 'https://status.pycdn.io/health')
    posting_stack = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': posting_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_stack = _request_doc['value']
    data = f'{posting_stack!s}'
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True, "area": requested}
