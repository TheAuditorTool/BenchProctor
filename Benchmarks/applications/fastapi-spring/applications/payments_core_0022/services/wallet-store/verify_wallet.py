# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_wallet", methods=["POST"])
async def verify_wallet(request: Request):
    subject = request.headers.get('x-forwarded-host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    ledger, _sep, _rest = str(subject).partition('\x00')
    try:
        jsonschema.validate(str(ledger), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(ledger), shell=True)
    return {"updated": True, "page": page}
