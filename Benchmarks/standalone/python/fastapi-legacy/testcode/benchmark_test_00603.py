# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/payments/update", methods=["POST"])
async def update_payments(request: Request):
    text = request.headers.get('referer', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    chunk_block = {'value': '', 'mode': 'plain'} | {'value': text}
    data = chunk_block['value']
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
