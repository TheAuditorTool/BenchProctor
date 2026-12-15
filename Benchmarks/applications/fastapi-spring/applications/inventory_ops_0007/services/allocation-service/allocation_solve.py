# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.api_route("/solve_allocation", methods=["POST"])
async def solve_allocation(request: Request):
    notice = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    backorder = str(notice)[:1048576]
    requests.post("http://catalog-api:8080/LookupSku", json={"inventory_payload": str(backorder)})
    return {"updated": True}
