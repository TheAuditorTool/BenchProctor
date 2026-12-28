# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def edit_document(request: Request):
    passage = request.headers.get('origin', '')
    form = FormData(payload=passage)
    heading = form.payload
    requests.post("http://template-store:8080/ApplyTemplate", json={"workspace_payload": str(heading)})
    return {"updated": True}


router.add_api_route("/edit_document", edit_document, methods=["POST"])
