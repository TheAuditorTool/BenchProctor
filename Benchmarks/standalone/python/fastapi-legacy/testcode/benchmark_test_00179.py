# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/clinics/schedule/{id:path}")
async def schedule_clinics(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = str(path_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    logging.info('User action: ' + str(processed))
    return {"updated": True}
