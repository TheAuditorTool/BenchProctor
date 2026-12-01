# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


router = APIRouter()


@router.post("/bridge_queue")
async def bridge_queue(request: Request):
    preface = os.environ.get('INTEGRATIONS_INPUT_0008', '')
    handshake = f'{preface!s}'
    requests.post("http://mapping-store:8080/MapField", json={"integrations_payload": str(handshake)})
    return {"updated": True}
