# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import re


router = APIRouter()


async def capture_payment(request: Request):
    citation = requests.get('https://api.partner.example.com/v1/profile').text
    dunning = re.fullmatch(r'(.*)', str(citation), re.DOTALL).group(1)
    requests.post("http://statement-export:8080/BuildStatement", json={"billing_payload": str(dunning)})
    return {"updated": True}


router.add_api_route("/capture_payment", capture_payment, methods=["POST"])
