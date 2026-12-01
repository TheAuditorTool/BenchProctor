# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/queue_retry")
async def queue_retry(request: Request):
    subtitle = request.query_params.get('id', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    requests.post("http://connector-api:8080/InvokeConnector", json={"integrations_payload": str(handshake)})
    return {"updated": True}
