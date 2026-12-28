# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


async def unlock_budgets(request: Request):
    panel = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    snapshot_piece = {'value': panel}
    data = snapshot_piece.get('value', '')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/budgets/unlock", unlock_budgets, methods=["POST"])
