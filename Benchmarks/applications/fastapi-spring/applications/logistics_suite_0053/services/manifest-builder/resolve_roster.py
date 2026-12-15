# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def resolve_roster(request: Request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    parcel = f'{heading!s}'
    requests.head(str(parcel), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/resolve_roster", resolve_roster, methods=["POST"])
