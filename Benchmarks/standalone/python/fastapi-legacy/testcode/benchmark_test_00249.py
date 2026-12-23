# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


async def transfer_batches(request: Request):
    requested = request.query_params.get('next_step', '/orders')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(sample) <= 32 for sample in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('next_step=' + str(requested),))
    column_block = request.cookies.get('session_token', '')
    _request_doc = {'value': column_block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column_block = _request_doc['value']
    def arrange_line(excerpt):
        return excerpt.strip()
    data = arrange_line(column_block)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(status_code=302, headers={'Location': str(data)})
