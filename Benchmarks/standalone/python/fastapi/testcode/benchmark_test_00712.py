# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
import jsonschema


router = APIRouter()


@router.post("/show")
async def show_packages(request: Request):
    extent = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = ','.join(map(str.strip, str(extent).split(',')))
    return Response(status_code=302, headers={'Location': str(data)})
