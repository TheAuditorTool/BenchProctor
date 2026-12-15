# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def unlock_balances(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(cookie_value))
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True, "page": page}


router.add_api_route("/balances/unlock", unlock_balances, methods=["POST"])
