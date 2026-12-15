# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


@router.post("/agreements/reopen")
async def reopen_agreements(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    return FileResponse('/var/app/data/' + str(data))
