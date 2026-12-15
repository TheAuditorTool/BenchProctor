# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/compact_checkpoint", methods=["POST"])
async def compact_checkpoint(request: Request):
    tagline = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = '{}'.format(tagline)
    s = socket.create_connection((urllib.parse.urlparse(str(inquiry)).hostname, 80))
    s.close()
    return {"updated": True}
