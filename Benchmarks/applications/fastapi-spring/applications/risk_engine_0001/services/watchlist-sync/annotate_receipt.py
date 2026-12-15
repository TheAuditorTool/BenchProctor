# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def annotate_receipt(request: Request):
    heading = request.headers.get('origin', '')
    if heading:
        grievance = heading
    else:
        grievance = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.post(str(verdict), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_receipt", annotate_receipt, methods=["POST"])
