# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@require_login
async def adjust_stock(request: Request):
    remark = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(remark)
    restock = collected
    requests.post("http://warehouse-sync:8080/SyncWarehouse", json={"inventory_payload": str(restock)})
    return {"updated": True}


router.add_api_route("/adjust_stock", adjust_stock, methods=["POST"])
