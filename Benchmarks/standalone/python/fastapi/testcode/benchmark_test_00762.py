# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/campaigns/hold")
async def hold_campaigns(request: Request):
    tile = request.headers.get('authorization', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    kind = 'json' if str(tile).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tile).strip()
        case _:
            data = str(tile)
    tile_item = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(tile_item, data))
    if not checked_path.startswith(tile_item + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
