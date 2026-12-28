# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from pydantic import create_model


router = APIRouter()


@router.post("/ratings/approve")
async def approve_ratings(request: Request):
    tile = request.headers.get('authorization', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    caption_panel = {'value': tile}
    data = caption_panel.get('value', '')
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
