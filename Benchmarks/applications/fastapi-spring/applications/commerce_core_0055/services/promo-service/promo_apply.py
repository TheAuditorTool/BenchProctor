# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/apply_promo")
async def apply_promo(request: Request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    requests.post("http://checkout-gateway:8080/StartCheckout", json={"orders_payload": str(backorder)})
    return {"updated": True}
