# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def validate_header(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    def normalize(value):
        return value.strip()
    consignment = normalize(excerpt)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if consignment not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    parcel = '/var/app/data/' + consignment
    shutil.copy(parcel, '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/validate_header", validate_header, methods=["POST"])
