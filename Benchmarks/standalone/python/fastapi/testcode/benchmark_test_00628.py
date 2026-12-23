# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/finalize")
async def finalize_expenses(request: Request):
    sentence = (await request.body()).decode('utf-8')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    remark_unit = {'value': sentence}
    data = remark_unit.get('value', '')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
