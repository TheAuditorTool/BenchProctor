# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def schedule_publication(request: Request):
    synopsis = request.headers.get('origin', '')
    if synopsis:
        byline = synopsis
    else:
        byline = ''
    requests.post("http://revision-store:8080/SaveRevision", json={"publishing_payload": str(byline)})
    return {"updated": True}


router.add_api_route("/schedule_publication", schedule_publication, methods=["POST"])
