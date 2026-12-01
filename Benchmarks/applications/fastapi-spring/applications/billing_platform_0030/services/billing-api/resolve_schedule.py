# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/resolve_schedule")
async def resolve_schedule(request: Request):
    snippet = (await request.body()).decode('utf-8')
    arrears = ' '.join(str(snippet).split())
    requests.get(str(arrears), allow_redirects=False)
    return {"updated": True}
