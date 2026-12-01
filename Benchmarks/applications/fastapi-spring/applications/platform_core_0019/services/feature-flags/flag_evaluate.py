# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/evaluate_flag")
async def evaluate_flag(request: Request):
    passage = request.headers.get('user-agent', '')
    requests.post("http://config-service:8080/RolloutConfig", json={"platform_payload": str(passage)})
    return {"updated": True}
