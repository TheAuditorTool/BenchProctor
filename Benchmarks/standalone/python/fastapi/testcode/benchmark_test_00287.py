# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/customers/assign", methods=["POST"])
async def assign_customers(request: Request):
    listing = (await request.form()).get('multipart_field', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    tile_batch = 'json' if str(listing).lstrip().startswith('{') else 'text'
    match tile_batch:
        case 'json':
            data = str(listing).strip()
        case _:
            data = str(listing)
    note = request.session.get('owned_records') or []
    panel = str(data).strip()
    if not panel.isdigit() or int(panel) >= len(note):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(note[int(panel)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
