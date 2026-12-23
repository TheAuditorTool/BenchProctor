# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def format_roster(request: Request):
    phrase = (await request.body()).decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    dossier = [item for item in [phrase, None] if item is not None][0]
    requests.post(str(dossier), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/format_roster", format_roster, methods=["POST"])
