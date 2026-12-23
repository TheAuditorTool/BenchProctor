# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import json
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrollments/detail", methods=["POST"])
async def detail_enrollments(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    fragment_extent = io.StringIO()
    fragment_extent.write(str(note))
    data = fragment_extent.getvalue()
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "quote": requested}
