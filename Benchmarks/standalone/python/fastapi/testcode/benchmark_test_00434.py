# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import json
import re
import jsonschema


@dataclass
class ScrollBlock:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def approve_budgets(request: Request):
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['sort'] = requested
    cell = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    page_row = ScrollBlock(payload=cell)
    data = page_row.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/budgets/approve", approve_budgets, methods=["POST"])
