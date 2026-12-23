# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/price")
async def price_vehicles(request: Request):
    caption = (await request.body()).decode('utf-8')
    data = '%s' % str(caption)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
