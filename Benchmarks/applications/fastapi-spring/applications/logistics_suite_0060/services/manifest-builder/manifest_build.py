# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def build_manifest(request: Request):
    wording = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    kind = 'json' if str(wording).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(wording).strip()
        case _:
            parcel = str(wording)
    requests.post("http://carrier-gateway:8080/DispatchCarrier", json={"shipping_payload": str(parcel)})
    return {"updated": True}


router.add_api_route("/build_manifest", build_manifest, methods=["POST"])
