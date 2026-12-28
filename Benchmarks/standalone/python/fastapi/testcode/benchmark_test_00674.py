# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io
import jsonschema


async def assign_coupons(request: Request):
    sentence = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    detail_strip = io.StringIO()
    detail_strip.write(str(sentence))
    data = detail_strip.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
