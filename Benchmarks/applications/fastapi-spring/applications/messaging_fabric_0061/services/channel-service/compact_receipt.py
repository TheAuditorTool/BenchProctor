# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compact_receipt/{id}")
async def compact_receipt(request: Request, id: str):
    footnote = request.path_params.get('id', '')
    parts = str(footnote).split(',')
    bulletin = ' '.join(parts)
    requests.get(str(bulletin), allow_redirects=False)
    return {"updated": True}
