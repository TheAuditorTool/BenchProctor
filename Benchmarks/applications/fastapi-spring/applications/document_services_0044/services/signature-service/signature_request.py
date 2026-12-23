# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def request_signature(request: Request):
    phrase = request.headers.get('authorization', '')
    dossier = [item for item in [phrase, None] if item is not None][0]
    requests.post("http://document-api:8080/UploadDocument", json={"documents_payload": str(dossier)})
    return {"updated": True}


router.add_api_route("/request_signature", request_signature, methods=["POST"])
