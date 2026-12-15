# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reopen_subscriptions(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    match {'value': field_value}:
        case {'value': data}:
            pass
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    request.app.state.active_tenant = str(processed)
    return {"updated": True, "page": page}


router.add_api_route("/subscriptions/reopen", reopen_subscriptions, methods=["POST"])
