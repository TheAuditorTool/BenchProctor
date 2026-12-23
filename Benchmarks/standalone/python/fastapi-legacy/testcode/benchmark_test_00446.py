# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


async def list_rosters(request: Request, field: str = Form('')):
    notice = field
    data = ','.join(map(str.strip, str(notice).split(',')))
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/rosters/list", list_rosters, methods=["POST"])
