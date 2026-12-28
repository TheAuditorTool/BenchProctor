# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/terms/review", methods=["POST"])
async def review_terms(request: Request):
    notice = request.headers.get('authorization', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    request.session['data'] = str(data)
    return {"updated": True}
