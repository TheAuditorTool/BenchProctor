# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/build_snapshot")
async def build_snapshot(request: Request):
    subtitle = request.headers.get('accept', '')
    reader = make_reader(subtitle)
    remittance = reader()
    parsed = json.loads(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
