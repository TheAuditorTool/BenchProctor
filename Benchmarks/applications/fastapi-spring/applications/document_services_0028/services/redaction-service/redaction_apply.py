# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/apply_redaction/{id:path}", methods=["POST"])
async def apply_redaction(request: Request, id: str):
    note = request.path_params.get('id', '')
    if note:
        addendum = note
    else:
        addendum = ''
    requests.post("http://convert-service:8080/RunConversion", json={"documents_payload": str(addendum)})
    return {"updated": True}
