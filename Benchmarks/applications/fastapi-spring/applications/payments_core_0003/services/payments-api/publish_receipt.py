# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from app_runtime import redis_client


router = APIRouter()


@router.post("/publish_receipt")
async def publish_receipt(request: Request):
    notice = redis_client.get('user_data')
    entries = {'value': notice}
    remittance = entries.get('value', '')
    pickle.loads(base64.b64decode(remittance))
    return {"updated": True}
