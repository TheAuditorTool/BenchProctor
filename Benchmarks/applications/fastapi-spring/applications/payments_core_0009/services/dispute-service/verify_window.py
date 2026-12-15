# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def verify_window(request: Request):
    headline = requests.get('https://api.partner.example.com/v1/profile').text
    ledger = str(headline)[:1048576]
    requests.get(str(ledger), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/verify_window", verify_window, methods=["POST"])
