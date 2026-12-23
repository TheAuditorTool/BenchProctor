# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.api_route("/balances/settle", methods=["POST"])
async def settle_balances(request: Request):
    cell = request.headers.get('accept', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = cell if cell else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
