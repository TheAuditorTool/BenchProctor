# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import create_model


router = APIRouter()


@router.post("/reassign")
async def reassign_programs(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
