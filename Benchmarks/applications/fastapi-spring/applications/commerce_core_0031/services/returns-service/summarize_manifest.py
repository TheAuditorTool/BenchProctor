# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/summarize_manifest")
async def summarize_manifest(request: Request):
    remark = (await request.body()).decode('utf-8')
    parts = str(remark).split(',')
    voucher = ' '.join(parts)
    s = socket.create_connection((urllib.parse.urlparse(str(voucher)).hostname, 80))
    s.close()
    return {"updated": True}
