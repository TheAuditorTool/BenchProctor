# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema


async def reconcile_tenants(request: Request):
    excerpt = request.headers.get('host', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '%s' % (excerpt,)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(status_code=302, headers={'Location': str(data)})
