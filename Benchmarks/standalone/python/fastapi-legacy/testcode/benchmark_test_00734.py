# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/schedule")
async def schedule_reservations(request: Request, field: str = Form('')):
    item = field
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(item).encode(), digestmod=SHA256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
