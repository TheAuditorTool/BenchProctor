# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io
import jsonschema


router = APIRouter()


@router.post("/products/merge")
async def merge_products(request: Request):
    remark_item = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': remark_item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark_item = _request_doc['value']
    remark_record = io.StringIO()
    remark_record.write(str(remark_item))
    data = remark_record.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
