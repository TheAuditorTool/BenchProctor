# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def schedule_payout(request: Request):
    headline = getattr((await request.form()).get('upload'), 'filename', '')
    reader = make_reader(headline)
    ledger = reader()
    requests.post("http://fx-service:8080/ConvertFx", json={"payments_payload": str(ledger)})
    return {"updated": True}


router.post("/schedule_payout")(schedule_payout)
