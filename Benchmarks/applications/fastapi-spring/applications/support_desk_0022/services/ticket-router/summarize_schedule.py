# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/summarize_schedule")
async def summarize_schedule(request: Request):
    snippet = request.query_params.get('id', '')
    grievance = f'{snippet!s}'
    s = socket.create_connection((urllib.parse.urlparse(str(grievance)).hostname, 80))
    s.close()
    return {"updated": True}
