# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/map_field", methods=["POST"])
async def map_field(request: Request):
    note = request.headers.get('accept', '')
    handshake = str(note).replace('\x00', '')
    requests.post("http://connector-api:8080/InvokeConnector", json={"integrations_payload": str(handshake)})
    return {"updated": True}
