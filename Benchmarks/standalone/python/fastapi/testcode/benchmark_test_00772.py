# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/suppliers/finalize", methods=["POST"])
async def finalize_suppliers(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def assemble_leaf(value):
        return value.strip()
    data = assemble_leaf(upload_name)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
