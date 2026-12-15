# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.post("/batch")
async def batch_channels(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return {"updated": True}
