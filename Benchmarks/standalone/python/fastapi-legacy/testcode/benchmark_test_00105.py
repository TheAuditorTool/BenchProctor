# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def settle_departments(request: Request):
    subject = request.query_params.get('id', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(subject)
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return {"updated": True, "sort": requested}


router.add_api_route("/departments/settle", settle_departments, methods=["POST"])
