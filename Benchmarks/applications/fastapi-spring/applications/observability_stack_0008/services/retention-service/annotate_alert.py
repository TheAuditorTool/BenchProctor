# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/annotate_alert", methods=["POST"])
async def annotate_alert(request: Request):
    preface = request.query_params.get('id', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    gauge = f'{preface!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(gauge), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
