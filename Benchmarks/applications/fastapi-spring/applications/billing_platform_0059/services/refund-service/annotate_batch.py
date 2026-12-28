# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import redis_client


router = APIRouter()


async def annotate_batch(request: Request):
    wording = redis_client.get('user_data')
    remittance, _sep, _rest = str(wording).partition('\x00')
    requests.post(str(remittance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_batch", annotate_batch, methods=["POST"])
