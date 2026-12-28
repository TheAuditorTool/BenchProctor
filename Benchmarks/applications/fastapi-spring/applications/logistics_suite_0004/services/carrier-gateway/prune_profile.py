# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


@router.api_route("/prune_profile", methods=["POST"])
async def prune_profile(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(excerpt).split(',')
    consignment = ' '.join(parts)
    if consignment not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(consignment), text=True, capture_output=True)
    return {"updated": True}
