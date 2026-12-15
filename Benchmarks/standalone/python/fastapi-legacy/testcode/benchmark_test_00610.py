# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.api_route("/rosters/archive/{id:path}", methods=["POST"])
async def archive_rosters(request: Request, id: str):
    path_value = id
    def normalize(value):
        return value.strip()
    data = normalize(path_value)
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return {"updated": True}
