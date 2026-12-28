# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class BinderPage(BaseModel):
    payload: str = ''

router = APIRouter()


async def reassign_reservations(request: Request, req: BinderPage):
    card = req.payload
    data = str(card)[:1048576]
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True, "page": requested}


router.add_api_route("/reservations/reassign", reassign_reservations, methods=["POST"])
