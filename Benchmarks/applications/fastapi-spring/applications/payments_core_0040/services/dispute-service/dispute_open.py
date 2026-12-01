# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/open_dispute")
async def open_dispute(request: Request):
    note = request.query_params.get('id', '')
    reader = make_reader(note)
    ledger = reader()
    requests.post("http://fx-service:8080/ConvertFx", json={"payments_payload": str(ledger)})
    return {"updated": True}
