# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


request_state: dict[str, str] = {}

router = APIRouter()


async def audit_snapshot(request: Request):
    notice = (await request.form()).get('field', '')
    request_state['last_input'] = notice
    verdict = request_state['last_input']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/audit_snapshot", audit_snapshot, methods=["POST"])
