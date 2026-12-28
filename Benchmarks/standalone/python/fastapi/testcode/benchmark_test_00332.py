# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/clinics/approve", methods=["POST"])
async def approve_clinics(request: Request):
    draft = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = '%s' % (draft,)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(fragment_strip) <= 32 for fragment_strip in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
