# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import jsonschema
from pydantic import create_model


router = APIRouter()


async def compact_checkpoint(request: Request):
    heading = request.headers.get('x-custom-header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    handshake = '{}'.format(heading)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(handshake), shell=True)
    return {"updated": True, "page": page}


router.post("/compact_checkpoint")(compact_checkpoint)
