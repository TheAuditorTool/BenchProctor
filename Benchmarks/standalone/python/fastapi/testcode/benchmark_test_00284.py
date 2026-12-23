# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/rank")
async def rank_agreements(request: Request):
    piece = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = str(piece).replace('\x00', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
