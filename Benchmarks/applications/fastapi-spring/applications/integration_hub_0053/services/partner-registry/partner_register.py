# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/register_partner")
async def register_partner(request: Request):
    wording = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    handshake = str(wording)[:1048576]
    requests.post("http://connector-api:8080/InvokeConnector", json={"integrations_payload": str(handshake)})
    return {"updated": True}
