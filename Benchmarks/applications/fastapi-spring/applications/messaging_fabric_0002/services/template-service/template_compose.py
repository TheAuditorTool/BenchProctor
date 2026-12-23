# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
from app_runtime import db


router = APIRouter()


async def compose_template(request: Request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    bulletin = json.loads(phrase).get('value', '')
    requests.post("http://message-api:8080/PublishMessage", json={"messaging_payload": str(bulletin)})
    return {"updated": True}


router.add_api_route("/compose_template", compose_template, methods=["POST"])
