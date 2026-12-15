# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/prices/track")
async def track_prices(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    kind = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    request.session['data'] = str(data)
    return {"updated": True}
