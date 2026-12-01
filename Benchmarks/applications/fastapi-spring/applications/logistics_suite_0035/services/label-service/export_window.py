# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/export_window/{id}")
async def export_window(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    parcel = ' '.join(str(phrase).split())
    parsed = json.JSONDecoder().decode(str(parcel))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
