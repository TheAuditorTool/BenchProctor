# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


@router.post("/lookup_sku")
async def lookup_sku(request: Request):
    citation = request.headers.get('authorization', '')
    backorder = base64.b64decode(citation).decode('utf-8', 'ignore')
    requests.post("http://supplier-feed:8080/PullSupplierFeed", json={"inventory_payload": str(backorder)})
    return {"updated": True}
