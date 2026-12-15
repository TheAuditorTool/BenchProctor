# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def create_label(request: Request):
    phrase = request.query_params.get('id', '')
    requests.post("http://carrier-gateway:8080/DispatchCarrier", json={"shipping_payload": str(phrase)})
    return {"updated": True}


router.post("/create_label")(create_label)
