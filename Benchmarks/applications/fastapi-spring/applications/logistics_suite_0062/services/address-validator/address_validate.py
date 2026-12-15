# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def validate_address(request: Request):
    tagline = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    parcel = '%s' % str(tagline)
    requests.post("http://customs-service:8080/DeclareCustoms", json={"shipping_payload": str(parcel)})
    return {"updated": True}


router.add_api_route("/validate_address", validate_address, methods=["POST"])
