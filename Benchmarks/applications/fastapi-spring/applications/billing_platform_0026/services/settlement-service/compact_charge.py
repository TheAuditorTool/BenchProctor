# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/compact_charge")
async def compact_charge(request: Request):
    subtitle = request.headers.get('accept', '')
    reader = make_reader(subtitle)
    remittance = reader()
    pickle.loads(base64.b64decode(remittance))
    return {"updated": True}
