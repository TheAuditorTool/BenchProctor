# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


router = APIRouter()


@router.post("/transform_payload")
async def transform_payload(request: Request):
    memo = os.environ.get('INTEGRATIONS_INPUT_0028', '')
    kind = 'json' if str(memo).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(memo).strip()
        case _:
            handshake = str(memo)
    requests.post("http://retry-service:8080/QueueRetry", json={"integrations_payload": str(handshake)})
    return {"updated": True}
