# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def submit_pickups(request: Request):
    fragment = request.headers.get('accept', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = re.fullmatch(r'(.*)', str(fragment), re.DOTALL).group(1)
    profile = json.loads(str(data)).get('profile')
    if profile is None:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)


router.add_api_route("/pickups/submit", submit_pickups, methods=["POST"])
