# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def annotate_bundle(request: Request):
    memo = request.headers.get('x-forwarded-for', '')
    addendum = re.fullmatch(r'(.*)', str(memo), re.DOTALL).group(1)
    parsed = json.JSONDecoder().decode(str(addendum))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/annotate_bundle", annotate_bundle, methods=["POST"])
