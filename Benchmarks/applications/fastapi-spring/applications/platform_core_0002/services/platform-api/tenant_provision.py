# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.api_route("/provision_tenant", methods=["POST"])
@require_login
async def provision_tenant(request: Request):
    subject = request.headers.get('accept', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    requests.post("http://audit-log:8080/AppendAudit", json={"platform_payload": str(persona)})
    return {"updated": True}
