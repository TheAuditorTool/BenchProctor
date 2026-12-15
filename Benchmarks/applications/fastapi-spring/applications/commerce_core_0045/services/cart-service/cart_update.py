# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/update_cart")
async def update_cart(request: Request):
    heading = (await request.form()).get('multipart_field', '')
    kind = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            backorder = str(heading).strip()
        case _:
            backorder = str(heading)
    requests.post("http://pricing-service:8080/QuotePrice", json={"orders_payload": str(backorder)})
    return {"updated": True}
