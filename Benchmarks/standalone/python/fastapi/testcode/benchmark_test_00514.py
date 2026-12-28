# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/show")
async def show_partners(request: Request):
    sheet = (request.headers.getlist('x-tag') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = [item for item in [sheet, None] if item is not None][0]
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
