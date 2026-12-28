# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/collections/confirm", methods=["POST"])
async def confirm_collections(request: Request):
    block = (await request.form()).get('multipart_field', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    page_card = 'json' if str(block).lstrip().startswith('{') else 'text'
    match page_card:
        case 'json':
            data = str(block).strip()
        case _:
            data = str(block)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
