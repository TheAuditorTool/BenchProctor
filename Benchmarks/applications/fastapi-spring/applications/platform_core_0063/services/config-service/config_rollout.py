# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/rollout_config")
async def rollout_config(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    kind = 'json' if str(subtitle).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subtitle).strip()
        case _:
            persona = str(subtitle)
    requests.post("http://platform-api:8080/ProvisionTenant", json={"platform_payload": str(persona)})
    return {"updated": True}
