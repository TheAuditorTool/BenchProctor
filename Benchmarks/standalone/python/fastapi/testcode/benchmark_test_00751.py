# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/tours/activate", methods=["POST"])
async def activate_tours(request: Request):
    clause = (await request.body()).decode('utf-8')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = '{}'.format(clause)
    summary_slip = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    strip = summary_slip.get(str(data))
    value = strip.upper()
    return JSONResponse({'plan': value}, status_code=200)
