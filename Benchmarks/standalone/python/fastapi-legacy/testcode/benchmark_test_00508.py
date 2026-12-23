# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/activate")
async def activate_payouts(request: Request):
    content = request.headers.get('authorization', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = str(content).replace('\x00', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
