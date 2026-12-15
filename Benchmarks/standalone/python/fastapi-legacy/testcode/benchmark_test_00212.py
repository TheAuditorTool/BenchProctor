# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model


router = APIRouter()


@router.post("/pickups/create")
async def create_pickups(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = f'{raw_body!s}'
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
