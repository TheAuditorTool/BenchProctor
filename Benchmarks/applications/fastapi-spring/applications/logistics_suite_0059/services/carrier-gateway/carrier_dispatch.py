# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def dispatch_carrier(request: Request):
    phrase = (request.headers.getlist('x-tag') or [''])[0]
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    consignment = ','.join(collected)
    requests.post("http://shipping-api:8080/QuoteShipment", json={"shipping_payload": str(consignment)})
    return {"updated": True}


router.post("/dispatch_carrier")(dispatch_carrier)
