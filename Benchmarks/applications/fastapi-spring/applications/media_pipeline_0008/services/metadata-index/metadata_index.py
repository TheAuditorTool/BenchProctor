# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/index_metadata")
async def index_metadata(request: Request):
    note = (await request.body()).decode('utf-8')
    montage = '{}'.format(note)
    requests.post("http://stream-packager:8080/BuildManifest", json={"media_payload": str(montage)})
    return {"updated": True}
