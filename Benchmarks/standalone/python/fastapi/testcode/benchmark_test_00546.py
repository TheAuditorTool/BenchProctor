# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/coupons/hold", methods=["POST"])
async def hold_coupons(request: Request):
    element = request.cookies.get('session_token', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    item_column = {'value': '', 'mode': 'plain'} | {'value': element}
    data = item_column['value']
    documents = [column for column in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
