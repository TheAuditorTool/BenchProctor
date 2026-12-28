# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/mint_token")
@require_login
async def mint_token(request: Request):
    tagline = request.query_params.get('id', '')
    requests.post("http://device-trust:8080/EnrollDevice", json={"identity_payload": str(tagline)})
    return {"updated": True}
