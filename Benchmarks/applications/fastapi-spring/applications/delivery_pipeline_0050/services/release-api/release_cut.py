# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import redis_client


router = APIRouter()


@router.api_route("/cut_release", methods=["POST"])
async def cut_release(request: Request):
    headline = redis_client.get('user_data')
    strip_value = lambda v: v.strip()
    blurb = strip_value(headline)
    requests.post("http://approval-gate:8080/RequestApproval", json={"delivery_payload": str(blurb)})
    return {"updated": True}
