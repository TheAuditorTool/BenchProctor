# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/detail")
async def detail_forecasts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = '{}'.format(tag_value)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
