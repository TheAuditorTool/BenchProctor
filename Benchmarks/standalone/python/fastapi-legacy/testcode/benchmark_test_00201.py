# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/collections/tally", methods=["POST"])
async def tally_collections(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
