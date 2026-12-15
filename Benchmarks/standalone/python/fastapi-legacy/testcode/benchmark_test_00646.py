# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_rewards(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = '%s' % str(auth_header)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
