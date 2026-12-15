# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


async def rotate_record(request: Request, id: str):
    quotation = request.path_params.get('id', '')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    remittance = '%s' % (quotation,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dunning = remittance
    subprocess.run(['sh'], input='ls -l -- ' + str(dunning), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/rotate_record/{id:path}", rotate_record, methods=["POST"])
