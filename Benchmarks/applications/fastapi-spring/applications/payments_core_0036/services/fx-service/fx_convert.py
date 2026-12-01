# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/convert_fx/{id}")
async def convert_fx(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            ledger = str(tagline).strip()
        case _:
            ledger = str(tagline)
    requests.post("http://capture-service:8080/SettleCapture", json={"payments_payload": str(ledger)})
    return {"updated": True}
