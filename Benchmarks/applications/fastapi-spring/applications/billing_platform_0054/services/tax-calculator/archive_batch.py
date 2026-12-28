# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/archive_batch")
async def archive_batch(request: Request):
    remark = request.query_params.get('id', '')
    dunning = f'{remark!s}'
    s = socket.create_connection((urllib.parse.urlparse(str(dunning)).hostname, 80))
    s.close()
    return {"updated": True}
