# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/pin")
async def pin_agreements(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data = upload_text if upload_text else 'default'
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True, "page": page}
