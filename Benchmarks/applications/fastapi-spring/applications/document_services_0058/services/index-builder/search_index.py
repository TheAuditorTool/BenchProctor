# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/index_document")
async def index_document(request: Request):
    heading = request.query_params.get('id', '')
    parts = str(heading).split(',')
    addendum = ' '.join(parts)
    requests.post("http://template-filler:8080/FillTemplate", json={"documents_payload": str(addendum)})
    return {"updated": True}
