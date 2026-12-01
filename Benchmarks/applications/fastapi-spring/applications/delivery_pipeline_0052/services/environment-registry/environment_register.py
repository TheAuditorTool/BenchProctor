# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/register_environment")
@require_login
async def register_environment(request: Request):
    synopsis = request.headers.get('x-custom-header', '')
    citation = '%s' % (synopsis,)
    requests.post("http://approval-gate:8080/RequestApproval", json={"delivery_payload": str(citation)})
    return {"updated": True}
