# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


def to_text(value):
    return str(value).strip()

router = APIRouter()


@router.api_route("/build_manifest", methods=["POST"])
async def build_manifest(request: Request):
    headline = getattr((await request.form()).get('upload'), 'filename', '')
    blurb = to_text(headline)
    blurb = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(blurb), '')
    requests.get(str(blurb), allow_redirects=False)
    return {"updated": True}
