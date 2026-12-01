# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle


router = APIRouter()


@router.post("/archive_delivery")
async def archive_delivery(request: Request):
    memo = getattr((await request.form()).get('upload'), 'filename', '')
    bulletin = f'{memo!s}'
    pickle.loads(base64.b64decode(bulletin))
    return {"updated": True}
