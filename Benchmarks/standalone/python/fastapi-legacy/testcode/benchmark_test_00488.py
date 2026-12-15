# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/refunds/extend", methods=["POST"])
async def extend_refunds(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(tag_value))
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return JSONResponse({'domain': domain}, status_code=200)
