# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/publish")
async def publish_stores(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", notice):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(notice)
    return {"updated": True}
