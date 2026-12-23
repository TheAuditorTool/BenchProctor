# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def lookup_sku(request: Request):
    caption = request.headers.get('user-agent', '')
    def normalize(value):
        return value.strip()
    restock = normalize(caption)
    requests.post("http://cycle-count:8080/RunCycleCount", json={"inventory_payload": str(restock)})
    return {"updated": True}


router.post("/lookup_sku")(lookup_sku)
