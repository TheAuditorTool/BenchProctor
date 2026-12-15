# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@require_login
async def apply_macro(request: Request):
    passage = request.query_params.get('id', '')
    requests.post("http://escalation-service:8080/RaiseEscalation", json={"support_payload": str(passage)})
    return {"updated": True}


router.post("/apply_macro")(apply_macro)
