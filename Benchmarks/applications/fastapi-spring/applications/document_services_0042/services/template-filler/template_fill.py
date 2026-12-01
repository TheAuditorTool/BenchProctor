# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/fill_template")
async def fill_template(request: Request):
    subtitle = request.query_params.get('id', '')
    def normalize(value):
        return value.strip()
    addendum = normalize(subtitle)
    requests.post("http://index-builder:8080/IndexDocument", json={"documents_payload": str(addendum)})
    return {"updated": True}
