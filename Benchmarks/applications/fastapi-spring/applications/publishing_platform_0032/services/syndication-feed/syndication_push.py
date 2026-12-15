# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io


router = APIRouter()


async def push_syndication(request: Request):
    subject = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    buffer = io.StringIO()
    buffer.write(str(subject))
    byline = buffer.getvalue()
    requests.post("http://schedule-service:8080/SchedulePublication", json={"publishing_payload": str(byline)})
    return {"updated": True}


router.add_api_route("/push_syndication", push_syndication, methods=["POST"])
