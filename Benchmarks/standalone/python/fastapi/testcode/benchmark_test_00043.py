# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import urllib.parse
import re
import jsonschema


async def pause_units(request: Request):
    tile_batch = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': tile_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile_batch = _request_doc['value']
    subject_row = 'json' if str(tile_batch).lstrip().startswith('{') else 'text'
    match subject_row:
        case 'json':
            data = str(tile_batch).strip()
        case _:
            data = str(tile_batch)
    requested = request.query_params.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    request.session['docs_url'] = requested
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
