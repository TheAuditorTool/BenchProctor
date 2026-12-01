# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/load_shipment")
async def load_shipment(request: Request):
    preface = (await request.form()).get('field', '')
    try:
        parcel = json.loads(preface).get('value', preface)
    except (json.JSONDecodeError, AttributeError):
        parcel = preface
    parsed = yaml.safe_load(parcel)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
