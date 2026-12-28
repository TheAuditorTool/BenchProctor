# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


def to_text(value):
    return str(value).strip()

router = APIRouter()


@router.post("/audit_threshold")
async def audit_threshold(request: Request):
    tagline = request.headers.get('origin', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    persona = to_text(tagline)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(persona), allow_redirects=False, timeout=5)
    return {"updated": True}
