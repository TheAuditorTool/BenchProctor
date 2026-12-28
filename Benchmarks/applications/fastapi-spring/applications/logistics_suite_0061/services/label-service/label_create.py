# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def create_label(request: Request):
    subject = (await request.form()).get('field', '')
    parcel, _sep, _rest = str(subject).partition('\x00')
    requests.post("http://manifest-builder:8080/BuildManifest", json={"shipping_payload": str(parcel)})
    return {"updated": True}


router.post("/create_label")(create_label)
