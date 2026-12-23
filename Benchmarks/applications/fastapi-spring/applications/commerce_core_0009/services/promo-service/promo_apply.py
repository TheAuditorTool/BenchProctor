# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/apply_promo/{id:path}")
async def apply_promo(request: Request, id: str):
    paragraph = request.path_params.get('id', '')
    match {'value': paragraph}:
        case {'value': backorder}:
            pass
    requests.post("http://returns-service:8080/RequestReturn", json={"orders_payload": str(backorder)})
    return {"updated": True}
