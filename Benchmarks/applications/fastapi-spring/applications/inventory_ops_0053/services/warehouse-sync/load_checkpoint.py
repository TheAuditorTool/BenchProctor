# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def load_checkpoint(request: Request):
    preface = (await request.form()).get('field', '')
    backorder = str(preface).replace('\x00', '')
    parsed = json.JSONDecoder().decode(str(backorder))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/load_checkpoint")(load_checkpoint)
