# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/lookup_sku")
async def lookup_sku(request: Request):
    transcript = request.query_params.get('id', '')
    backorder = transcript if transcript else 'default'
    requests.post("http://reservation-service:8080/HoldReservation", json={"inventory_payload": str(backorder)})
    return {"updated": True}
