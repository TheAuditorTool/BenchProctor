# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_projects(request: Request):
    card = (request.headers.getlist('x-tag') or [''])[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data, sheet_column, outline = str(card).partition('\x00')
    requested = request.query_params.get('cover', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        request.session['cover'] = requested
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}
