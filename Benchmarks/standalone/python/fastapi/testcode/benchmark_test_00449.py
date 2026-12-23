# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


router = APIRouter()


@router.post("/lots/close")
async def close_lots(request: Request):
    summary = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = '%s' % (summary,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    exec(str(data))
    return {"updated": True}
