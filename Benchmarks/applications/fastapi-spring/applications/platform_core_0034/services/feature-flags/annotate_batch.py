# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_batch/{id:path}")
async def annotate_batch(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake = ' '.join(str(subtitle).split())
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return {"updated": True, "page": page}
