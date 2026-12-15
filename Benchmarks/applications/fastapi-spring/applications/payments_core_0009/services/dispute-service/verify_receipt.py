# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def verify_receipt(request: Request):
    headline = (request.headers.getlist('x-tag') or [''])[0]
    ledger = '{}'.format(headline)
    try:
        jsonschema.validate(str(ledger), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    remittance = ledger
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return {"updated": True, "page": page}


router.add_api_route("/verify_receipt", verify_receipt, methods=["POST"])
