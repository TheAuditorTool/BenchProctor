# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/prune_index", methods=["POST"])
async def prune_index(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    consignment = str(excerpt).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", consignment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(consignment))
    return {"updated": True}
