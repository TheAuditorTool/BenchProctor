# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def roll_digest(request: Request):
    transcript = ((await request.form()).getlist('tags') or [''])[0]
    bulletin = transcript if transcript else 'default'
    requests.post("http://template-service:8080/ComposeTemplate", json={"messaging_payload": str(bulletin)})
    return {"updated": True}


router.add_api_route("/roll_digest", roll_digest, methods=["POST"])
