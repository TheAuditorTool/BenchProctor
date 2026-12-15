# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def track_presence(request: Request):
    remark = (await request.body()).decode('utf-8')
    headline = '%s' % str(remark)
    requests.post("http://share-service:8080/GrantShare", json={"workspace_payload": str(headline)})
    return {"updated": True}


router.add_api_route("/track_presence", track_presence, methods=["POST"])
