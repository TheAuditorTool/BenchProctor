# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def create_ticket(request: Request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    inquiry = normalize(tagline)
    requests.post("http://ticket-router:8080/RouteTicket", json={"support_payload": str(inquiry)})
    return {"updated": True}


router.post("/create_ticket")(create_ticket)
