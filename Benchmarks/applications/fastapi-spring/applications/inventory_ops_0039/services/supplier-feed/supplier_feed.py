# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def pull_supplier_feed(request: Request):
    snippet = (await request.body()).decode('utf-8')
    parts = str(snippet).split(',')
    backorder = ' '.join(parts)
    requests.post("http://reorder-service:8080/PlanReorder", json={"inventory_payload": str(backorder)})
    return {"updated": True}


router.post("/pull_supplier_feed")(pull_supplier_feed)
