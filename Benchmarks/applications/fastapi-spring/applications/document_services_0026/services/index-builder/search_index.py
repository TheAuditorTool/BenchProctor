# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/index_document")
async def index_document(request: Request):
    preface = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    addendum = str(preface)[:1048576]
    requests.post("http://convert-service:8080/RunConversion", json={"documents_payload": str(addendum)})
    return {"updated": True}
