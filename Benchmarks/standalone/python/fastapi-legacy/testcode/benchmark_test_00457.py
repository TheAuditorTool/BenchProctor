# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import json
from pydantic import create_model


router = APIRouter()


@router.post("/periods/reschedule")
async def reschedule_periods(request: Request):
    segment = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = ' '.join(str(segment).split())
    raise HTTPException(status_code=303, headers={'Location': str(data)})
