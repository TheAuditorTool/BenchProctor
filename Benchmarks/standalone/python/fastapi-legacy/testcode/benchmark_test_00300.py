# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/contracts/plan")
async def plan_contracts(request: Request):
    segment = (await request.form()).get('multipart_field', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = str(segment)[:1048576]
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
