# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def unlock_contacts(request: Request):
    sheet = (request.headers.getlist('x-tag') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = [item for item in [sheet, None] if item is not None][0]
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/contacts/unlock", unlock_contacts, methods=["POST"])
