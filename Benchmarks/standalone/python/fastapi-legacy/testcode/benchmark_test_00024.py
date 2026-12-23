# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.api_route("/inspections/price", methods=["POST"])
async def price_inspections(request: Request):
    entry = request.cookies.get('session_token', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    heading_row = io.StringIO()
    heading_row.write(str(entry))
    data = heading_row.getvalue()
    remark = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(remark)}, status_code=200)
