# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/triage_alert")
async def triage_alert(request: Request):
    memo = request.headers.get('x-forwarded-host', '')
    verdict, _sep, _rest = str(memo).partition('\x00')
    requests.post("http://watchlist-sync:8080/SyncWatchlist", json={"risk_payload": str(verdict)})
    return {"updated": True}
