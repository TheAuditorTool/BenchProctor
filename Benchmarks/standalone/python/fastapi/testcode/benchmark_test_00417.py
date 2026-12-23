# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_courses(request: Request):
    memo = request.headers.get('origin', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data, caption_panel, listing = str(memo).partition('\x00')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)


router.add_api_route("/courses/review", review_courses, methods=["POST"])
