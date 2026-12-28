# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


@dataclass
class VolumeSlip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/orders/rate", methods=["POST"])
async def rate_orders(request: Request):
    tile_entry = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    tile_entry = create_model('_RequestModel', value=(str | None, None))(value=tile_entry).value
    caption_leaf = VolumeSlip(payload=tile_entry)
    data = caption_leaf.payload
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(caption_row) <= 32 for caption_row in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return RedirectResponse(url=str(data))
