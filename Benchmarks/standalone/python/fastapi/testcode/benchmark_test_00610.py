# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException


router = APIRouter()


@router.post("/duplicate")
async def duplicate_courses(request: Request):
    user_id = request.query_params.get('id', '')
    data = '{}'.format(user_id)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
