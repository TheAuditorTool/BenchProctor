# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compact_dispute")
async def compact_dispute(request: Request):
    notice = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    remittance, _sep, _rest = str(notice).partition('\x00')
    requests.head(str(remittance), allow_redirects=False, timeout=5)
    return {"updated": True}
