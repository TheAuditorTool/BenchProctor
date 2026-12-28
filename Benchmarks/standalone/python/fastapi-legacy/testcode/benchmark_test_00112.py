# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def approve_drivers(request: Request):
    sample = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = f'{sample!s}'
    requested = request.query_params.get('manifest', '')
    if requested:
        paragraph_slip = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(paragraph_slip, requested))
        if not checked_path.startswith(paragraph_slip + os.sep):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True, "manifest": requested}


router.add_api_route("/drivers/approve", approve_drivers, methods=["POST"])
