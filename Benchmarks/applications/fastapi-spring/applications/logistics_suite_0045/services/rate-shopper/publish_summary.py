# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/publish_summary/{id}")
async def publish_summary(request: Request, id: str):
    preface = request.path_params.get('id', '')
    reader = make_reader(preface)
    parcel = reader()
    s = socket.create_connection((urllib.parse.urlparse(str(parcel)).hostname, 80))
    s.close()
    return {"updated": True}
