# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def settle_capture(request: Request):
    phrase = (await request.body()).decode('utf-8')
    remittance = '{}'.format(phrase)
    requests.post("http://fx-service:8080/ConvertFx", json={"payments_payload": str(remittance)})
    return {"updated": True}


router.add_api_route("/settle_capture", settle_capture, methods=["POST"])
