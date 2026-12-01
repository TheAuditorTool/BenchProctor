# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/post_ledger_entry")
async def post_ledger_entry(request: Request):
    caption = (await request.json()).get('payload', '')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    requests.post("http://dunning-service:8080/SendDunningNotice", json={"billing_payload": str(remittance)})
    return {"updated": True}
