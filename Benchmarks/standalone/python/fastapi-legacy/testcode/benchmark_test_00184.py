# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


router = APIRouter()


@router.post("/create")
async def create_periods(request: Request):
    requested = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    sample_part = request.headers.get('accept', '')
    lay_field = lambda quote: quote.strip()
    data = lay_field(sample_part)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True}
