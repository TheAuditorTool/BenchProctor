# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def publish_plans(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = [item for item in [raw_body, None] if item is not None][0]
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}


router.add_api_route("/plans/publish", publish_plans, methods=["POST"])
