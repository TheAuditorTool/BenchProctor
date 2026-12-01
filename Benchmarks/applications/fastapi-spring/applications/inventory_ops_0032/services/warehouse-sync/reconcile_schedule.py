# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/reconcile_schedule")
async def reconcile_schedule(request: Request):
    preface = request.cookies.get('session_token', '')
    reader = make_reader(preface)
    backorder = reader()
    parsed = json.JSONDecoder().decode(str(backorder))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
