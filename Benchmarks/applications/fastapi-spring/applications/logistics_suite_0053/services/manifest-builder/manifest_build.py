# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def build_manifest(request: Request):
    heading = (await request.form()).get('field', '')
    parcel, _sep, _rest = str(heading).partition('\x00')
    requests.post("http://customs-service:8080/DeclareCustoms", json={"shipping_payload": str(parcel)})
    return {"updated": True}


router.add_api_route("/build_manifest", build_manifest, methods=["POST"])
