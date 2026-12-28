# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/payments/rate", methods=["POST"])
async def rate_payments(request: Request):
    heading = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
