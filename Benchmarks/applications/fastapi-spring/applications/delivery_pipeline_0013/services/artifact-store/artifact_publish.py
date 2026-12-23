# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import redis_client


router = APIRouter()


async def publish_artifact(request: Request):
    caption = redis_client.get('user_data')
    subject = caption.decode('utf-8', 'ignore') if isinstance(caption, bytes) else caption
    requests.post("http://approval-gate:8080/RequestApproval", json={"delivery_payload": str(subject)})
    return {"updated": True}


router.add_api_route("/publish_artifact", publish_artifact, methods=["POST"])
