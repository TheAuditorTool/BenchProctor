# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def pull_supplier_feed(request: Request):
    snippet = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    backorder = str(snippet)[:1048576]
    requests.post("http://reorder-service:8080/PlanReorder", json={"inventory_payload": str(backorder)})
    return {"updated": True}


router.post("/pull_supplier_feed")(pull_supplier_feed)
