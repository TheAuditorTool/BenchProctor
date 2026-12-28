# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema
from pydantic import create_model


router = APIRouter()


async def enrich_profile(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    rendition = str(passage).replace('\x00', '')
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return {"updated": True, "page": page}


router.add_api_route("/enrich_profile", enrich_profile, methods=["POST"])
