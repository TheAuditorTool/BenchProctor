# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def promote_canary(request: Request, id: str):
    citation = request.path_params.get('id', '')
    def normalize(value):
        return value.strip()
    memo = normalize(citation)
    requests.post("http://approval-gate:8080/RequestApproval", json={"delivery_payload": str(memo)})
    return {"updated": True}


router.post("/promote_canary/{id:path}")(promote_canary)
