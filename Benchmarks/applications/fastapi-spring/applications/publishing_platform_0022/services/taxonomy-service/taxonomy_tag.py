# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def tag_taxonomy(request: Request):
    notice = request.headers.get('host', '')
    addendum = [item for item in [notice, None] if item is not None][0]
    requests.post("http://schedule-service:8080/SchedulePublication", json={"publishing_payload": str(addendum)})
    return {"updated": True}


router.post("/tag_taxonomy")(tag_taxonomy)
