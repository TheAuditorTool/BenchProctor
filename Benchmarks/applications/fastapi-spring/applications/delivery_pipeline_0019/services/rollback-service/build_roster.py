# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.api_route("/build_roster", methods=["POST"])
async def build_roster(request: Request):
    memo = (request.headers.getlist('x-tag') or [''])[0]
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    subject = '{}'.format(memo)
    with httpx.Client(base_url=str(subject), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
