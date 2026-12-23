# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/facilities/detail", methods=["POST"])
async def detail_facilities(request: Request):
    entry = request.headers.get('x-custom-header', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    if not re.fullmatch("^(asc|desc|name|created)$", str(entry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    eval(str(entry))
    return {"updated": True, "archived": requested}
