# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from app_runtime import db


router = APIRouter()


@router.api_route("/prune_summary", methods=["POST"])
async def prune_summary(request: Request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(snippet).split(',')
    gauge = ' '.join(parts)
    s = socket.create_connection((urllib.parse.urlparse(str(gauge)).hostname, 80))
    s.close()
    return {"updated": True}
