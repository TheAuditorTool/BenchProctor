# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/reconcile_header")
async def reconcile_header(request: Request):
    citation = (await request.body()).decode('utf-8')
    def normalize(value):
        return value.strip()
    backorder = normalize(citation)
    requests.get(str(backorder), allow_redirects=False)
    return {"updated": True}
