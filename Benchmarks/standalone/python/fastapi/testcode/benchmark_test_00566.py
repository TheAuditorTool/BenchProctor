# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
import jsonschema


router = APIRouter()


async def plan_returns(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '%s' % (xml_value,)
    return Response(status_code=302, headers={'Location': str(data)})


router.add_api_route("/returns/plan", plan_returns, methods=["POST"])
