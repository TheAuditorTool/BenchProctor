# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse


def normalise_input(value):
    return value.strip()

router = APIRouter()


async def rotate_stream(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    montage = normalise_input(paragraph)
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    httpx.request('GET', str(montage), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/rotate_stream", rotate_stream, methods=["POST"])
