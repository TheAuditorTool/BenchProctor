# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def sync_warehouse(request: Request):
    blurb = request.headers.get('referer', '')
    strip_value = lambda v: v.strip()
    restock = strip_value(blurb)
    requests.post("http://reservation-service:8080/HoldReservation", json={"inventory_payload": str(restock)})
    return {"updated": True}


router.post("/sync_warehouse")(sync_warehouse)
