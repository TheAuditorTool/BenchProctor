# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from pydantic import create_model


router = APIRouter()


@router.post("/review")
async def review_prescriptions(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '{}'.format(referer_value)
    return RedirectResponse(url=str(data))
