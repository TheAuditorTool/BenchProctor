# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def request_approval(request: Request):
    footnote = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    summary = '%s' % str(footnote)
    requests.post("http://release-api:8080/CutRelease", json={"delivery_payload": str(summary)})
    return {"updated": True}


router.post("/request_approval")(request_approval)
