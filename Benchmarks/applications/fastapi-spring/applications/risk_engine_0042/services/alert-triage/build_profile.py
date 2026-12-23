# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema
from pydantic import create_model


router = APIRouter()


async def build_profile(request: Request):
    notice = request.headers.get('x-custom-header', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    strip_value = lambda v: v.strip()
    verdict = strip_value(notice)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(verdict), shell=True)
    return {"updated": True, "page": page}


router.add_api_route("/build_profile", build_profile, methods=["POST"])
