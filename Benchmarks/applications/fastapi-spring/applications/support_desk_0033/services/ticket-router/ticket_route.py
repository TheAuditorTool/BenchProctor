# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/route_ticket/{id:path}", methods=["POST"])
async def route_ticket(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    reader = make_reader(tagline)
    inquiry = reader()
    requests.post("http://attachment-store:8080/StoreAttachment", json={"support_payload": str(inquiry)})
    return {"updated": True}
