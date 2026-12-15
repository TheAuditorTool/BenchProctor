# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/upload_asset/{id:path}")
async def upload_asset(request: Request, id: str):
    synopsis = request.path_params.get('id', '')
    montage = synopsis if synopsis else 'default'
    requests.post("http://metadata-index:8080/IndexMetadata", json={"media_payload": str(montage)})
    return {"updated": True}
