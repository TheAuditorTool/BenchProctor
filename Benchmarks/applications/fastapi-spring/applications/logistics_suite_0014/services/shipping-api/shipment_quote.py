# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


async def quote_shipment(request: Request):
    transcript = request.query_params.get('id', '')
    parcel = unquote(transcript)
    requests.post("http://tracking-service:8080/PollTracking", json={"shipping_payload": str(parcel)})
    return {"updated": True}


router.add_api_route("/quote_shipment", quote_shipment, methods=["POST"])
