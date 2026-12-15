# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException


router = APIRouter()


@router.post("/approve")
async def approve_shifts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = '{}'.format(tag_value)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
