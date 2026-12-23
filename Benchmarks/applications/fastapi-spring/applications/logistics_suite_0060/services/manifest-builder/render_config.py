# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def render_config(request: Request):
    wording = (await request.form()).get('multipart_field', '')
    parcel, _sep, _rest = str(wording).partition('\x00')
    base_dir = '/var/app/data'
    consignment = os.path.realpath(os.path.join(base_dir, parcel))
    if not consignment.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', consignment)
    return {"updated": True}


router.add_api_route("/render_config", render_config, methods=["POST"])
