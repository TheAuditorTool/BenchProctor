# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def provision_channel(request: Request):
    headline = request.headers.get('x-custom-header', '')
    requests.post("http://delivery-service:8080/DispatchDelivery", json={"messaging_payload": str(headline)})
    return {"updated": True}


router.post("/provision_channel")(provision_channel)
