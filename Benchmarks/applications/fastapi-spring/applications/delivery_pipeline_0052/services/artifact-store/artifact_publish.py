# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def publish_artifact(request: Request):
    synopsis = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    parts = str(synopsis).split(',')
    citation = ' '.join(parts)
    requests.post("http://deploy-service:8080/RunDeploy", json={"delivery_payload": str(citation)})
    return {"updated": True}


router.post("/publish_artifact")(publish_artifact)
