# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import re
import jsonschema


router = APIRouter()


@router.post("/segments/finalize")
async def finalize_segments(request: Request):
    part = request.headers.get('origin', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    memo_line = functools.partial(''.join, [str(part)])
    data = memo_line()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
