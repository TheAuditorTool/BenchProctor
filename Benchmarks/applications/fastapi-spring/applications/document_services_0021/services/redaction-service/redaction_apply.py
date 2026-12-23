# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@require_login
async def apply_redaction(request: Request):
    note = request.query_params.get('id', '')
    requests.post("http://archive-store:8080/StoreArchive", json={"documents_payload": str(note)})
    return {"updated": True}


router.post("/apply_redaction")(apply_redaction)
