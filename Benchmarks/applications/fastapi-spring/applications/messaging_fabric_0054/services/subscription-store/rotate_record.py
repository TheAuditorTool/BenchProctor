# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/rotate_record")
async def rotate_record(request: Request):
    subtitle = request.query_params.get('id', '')
    bulletin = subtitle if subtitle else 'default'
    return HTMLResponse('<div>' + str(bulletin) + '</div>')
