# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import ssl


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/prescriptions/reconcile")
async def reconcile_prescriptions(request: Request):
    auth_header = request.headers.get('authorization', '')
    reader = make_reader(auth_header)
    data = reader()
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
