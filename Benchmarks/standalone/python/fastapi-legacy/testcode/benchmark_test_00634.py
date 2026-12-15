# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


router = APIRouter()


async def approve_kits(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    def normalize(value):
        return value.strip()
    data = normalize(tag_header)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True, "page": page}


router.add_api_route("/kits/approve", approve_kits, methods=["POST"])
