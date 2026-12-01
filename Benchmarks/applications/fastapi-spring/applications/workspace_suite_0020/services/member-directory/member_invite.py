# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/invite_member")
async def invite_member(request: Request):
    heading = request.query_params.get('id', '')
    requests.post("http://share-service:8080/GrantShare", json={"workspace_payload": str(heading)})
    return {"updated": True}
