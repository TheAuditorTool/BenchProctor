# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/refunds/rate", methods=["POST"])
async def rate_refunds(request: Request):
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    title = (await request.form()).get('multipart_field', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '%s' % (title,)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "base": requested}
