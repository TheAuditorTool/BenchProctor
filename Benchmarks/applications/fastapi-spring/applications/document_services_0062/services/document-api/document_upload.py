# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def upload_document(request: Request):
    excerpt = request.headers.get('x-forwarded-host', '')
    def normalize(value):
        return value.strip()
    dossier = normalize(excerpt)
    requests.post("http://archive-store:8080/StoreArchive", json={"documents_payload": str(dossier)})
    return {"updated": True}


router.add_api_route("/upload_document", upload_document, methods=["POST"])
