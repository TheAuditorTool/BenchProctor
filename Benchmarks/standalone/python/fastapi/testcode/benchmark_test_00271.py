# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/promotions/show")
async def show_promotions(request: Request):
    tile = request.headers.get('accept', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    try:
        data = json.loads(tile).get('value', tile)
    except (json.JSONDecodeError, AttributeError):
        data = tile
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JSONResponse({'plan': str(tier)}, status_code=200)
    else:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    return {"updated": True}
