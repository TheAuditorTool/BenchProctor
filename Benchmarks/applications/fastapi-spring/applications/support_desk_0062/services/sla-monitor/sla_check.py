# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/check_sla")
async def check_sla(request: Request):
    blurb = (await request.body()).decode('utf-8')
    kind = 'json' if str(blurb).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(blurb).strip()
        case _:
            inquiry = str(blurb)
    requests.post("http://support-api:8080/CreateTicket", json={"support_payload": str(inquiry)})
    return {"updated": True}
