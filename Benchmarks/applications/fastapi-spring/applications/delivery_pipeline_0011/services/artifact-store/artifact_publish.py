# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/publish_artifact")
async def publish_artifact(request: Request):
    passage = (await request.json()).get('payload', '')
    phrase = ' '.join(str(passage).split())
    requests.post("http://environment-registry:8080/RegisterEnvironment", json={"delivery_payload": str(phrase)})
    return {"updated": True}
