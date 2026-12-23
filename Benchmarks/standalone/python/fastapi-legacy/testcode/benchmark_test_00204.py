# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/bids/activate", methods=["POST"])
async def activate_bids(request: Request):
    quote = request.headers.get('x-forwarded-host', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = ' '.join(str(quote).split())
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
