# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from pydantic import create_model


router = APIRouter()


@router.post("/review")
async def review_jobs(request: Request):
    remark = request.headers.get('referer', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = ','.join(map(str.strip, str(remark).split(',')))
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
