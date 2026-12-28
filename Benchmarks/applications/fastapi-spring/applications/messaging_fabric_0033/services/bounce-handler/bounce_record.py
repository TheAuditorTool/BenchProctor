# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/record_bounce")
async def record_bounce(request: Request):
    headline = request.query_params.get('id', '')
    requests.post("http://template-service:8080/ComposeTemplate", json={"messaging_payload": str(headline)})
    return {"updated": True}
