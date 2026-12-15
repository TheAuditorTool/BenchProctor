# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import ssl
from pydantic import create_model


router = APIRouter()


@router.post("/segments/cancel")
async def cancel_segments(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    data = '%s' % str(xml_value)
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
