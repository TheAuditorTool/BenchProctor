# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/prescriptions/extend")
async def extend_prescriptions(request: Request):
    user_id = request.query_params.get('id', '')
    data = str(user_id).replace('\x00', '')
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
