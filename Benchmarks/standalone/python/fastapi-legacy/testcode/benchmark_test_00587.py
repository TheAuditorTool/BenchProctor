# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
import jsonschema


router = APIRouter()


@router.api_route("/units/reconcile", methods=["POST"])
async def reconcile_units(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    fields = {'value': raw_body}
    data = fields.get('value', '')
    return Response(status_code=302, headers={'Location': str(data)})
