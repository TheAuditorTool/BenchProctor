# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/fleets/confirm", methods=["POST"])
async def confirm_fleets(request: Request):
    caption = request.headers.get('referer', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    match {'value': caption}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
