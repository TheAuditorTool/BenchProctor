# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def sync_warehouse(request: Request, id: str):
    preface = request.path_params.get('id', '')
    backorder, _sep, _rest = str(preface).partition('\x00')
    requests.post("http://supplier-feed:8080/PullSupplierFeed", json={"inventory_payload": str(backorder)})
    return {"updated": True}


router.post("/sync_warehouse/{id:path}")(sync_warehouse)
