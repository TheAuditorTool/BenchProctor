# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import io
import jsonschema


router = APIRouter()


@router.post("/merge")
async def merge_prices(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(forwarded_host))
    data = buffer.getvalue()
    return Response(headers={'Refresh': '0; url=' + str(data)})
