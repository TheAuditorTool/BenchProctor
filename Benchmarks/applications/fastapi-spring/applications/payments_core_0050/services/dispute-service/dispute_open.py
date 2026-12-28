# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def open_dispute(request: Request):
    wording = request.headers.get('user-agent', '')
    reader = make_reader(wording)
    ledger = reader()
    requests.post("http://payout-service:8080/SchedulePayout", json={"payments_payload": str(ledger)})
    return {"updated": True}


router.post("/open_dispute")(open_dispute)
