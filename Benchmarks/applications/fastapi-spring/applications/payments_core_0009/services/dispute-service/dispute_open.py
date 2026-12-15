# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def open_dispute(request: Request):
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    ledger = strip_value(headline)
    requests.post("http://reconcile-service:8080/RunReconciliation", json={"payments_payload": str(ledger)})
    return {"updated": True}


router.add_api_route("/open_dispute", open_dispute, methods=["POST"])
