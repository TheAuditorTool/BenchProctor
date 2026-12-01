# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/upload_asset")
async def upload_asset(request: Request):
    citation = request.query_params.get('id', '')
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    requests.post("http://metadata-index:8080/IndexMetadata", json={"media_payload": str(montage)})
    return {"updated": True}
