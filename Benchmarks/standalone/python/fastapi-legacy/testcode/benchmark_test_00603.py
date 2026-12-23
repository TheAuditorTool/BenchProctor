# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/publish")
async def publish_payouts(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = ' '.join(str(nested_value).split())
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
