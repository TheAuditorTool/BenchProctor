# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import redis_client


router = APIRouter()


async def quote_shipment(request: Request):
    excerpt = redis_client.get('user_data')
    def normalize(value):
        return value.strip()
    consignment = normalize(excerpt)
    requests.post("http://tracking-service:8080/PollTracking", json={"shipping_payload": str(consignment)})
    return {"updated": True}


router.add_api_route("/quote_shipment", quote_shipment, methods=["POST"])
