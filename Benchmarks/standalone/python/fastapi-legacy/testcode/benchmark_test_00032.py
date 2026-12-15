# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def suspend_grants(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = re.fullmatch(r'(.*)', str(multipart_value), re.DOTALL).group(1)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is None:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    domain = match.group(1)
    return JSONResponse({'domain': domain}, status_code=200)


router.add_api_route("/grants/suspend", suspend_grants, methods=["POST"])
