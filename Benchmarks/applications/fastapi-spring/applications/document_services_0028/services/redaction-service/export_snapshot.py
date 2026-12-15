# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


request_state: dict[str, str] = {}

router = APIRouter()


@router.api_route("/export_snapshot", methods=["POST"])
async def export_snapshot(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    request_state['last_input'] = note
    addendum = request_state['last_input']
    try:
        parsed = urlparse(addendum)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", addendum) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    dossier = addendum
    httpx.request('GET', str(dossier), follow_redirects=False, timeout=5)
    return {"updated": True}
