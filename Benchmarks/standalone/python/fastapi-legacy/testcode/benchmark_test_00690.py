# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/approve")
async def approve_promotions(request: Request):
    draft = request.query_params.get('id', '')
    piece_line = {'value': draft}
    data = piece_line.get('value', '')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
