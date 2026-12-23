# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit


router = APIRouter()


@router.post("/plan")
async def plan_leads(request: Request):
    item = request.query_params.get('id', '')
    subject_card = {'value': item}
    data = subject_card.get('value', '')
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['expand'] = requested
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
