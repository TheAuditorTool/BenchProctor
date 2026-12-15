# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def summarize_artifact(request: Request):
    summary = request.headers.get('referer', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    fields = {'value': summary}
    notice = fields.get('value', '')
    s = socket.create_connection((urllib.parse.urlparse(str(notice)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/summarize_artifact")(summarize_artifact)
