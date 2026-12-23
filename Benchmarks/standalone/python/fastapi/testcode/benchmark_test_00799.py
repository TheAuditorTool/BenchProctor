# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/drivers/track")
async def track_drivers(request: Request):
    clause = request.headers.get('authorization', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    def settle_sheet(extent_piece):
        return extent_piece.strip()
    data = settle_sheet(clause)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
