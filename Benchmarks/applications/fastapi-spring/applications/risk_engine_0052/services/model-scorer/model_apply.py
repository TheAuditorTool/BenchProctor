# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/apply_model", methods=["POST"])
async def apply_model(request: Request):
    memo = request.headers.get('accept', '')
    verdict = ' '.join(str(memo).split())
    requests.post("http://case-service:8080/OpenCase", json={"risk_payload": str(verdict)})
    return {"updated": True}
