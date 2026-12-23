# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/reconcile_summary")
async def reconcile_summary(request: Request):
    passage = requests.get('https://api.partner.example.com/v1/profile').text
    requests.head(str(passage), allow_redirects=False, timeout=5)
    return {"updated": True}
