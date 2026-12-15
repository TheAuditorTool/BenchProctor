# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def archive_packages(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = [item for item in [multipart_value, None] if item is not None][0]
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/packages/archive", archive_packages, methods=["POST"])
