# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def hold_reservation(request: Request):
    summary = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    if summary:
        restock = summary
    else:
        restock = ''
    requests.post("http://catalog-api:8080/LookupSku", json={"inventory_payload": str(restock)})
    return {"updated": True}


router.add_api_route("/hold_reservation", hold_reservation, methods=["POST"])
