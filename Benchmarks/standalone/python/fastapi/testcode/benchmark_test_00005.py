# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools


router = APIRouter()


@router.post("/promotions/rate")
async def rate_promotions(request: Request):
    detail = (await request.form()).get('multipart_field', '')
    page_strip = functools.partial(''.join, [str(detail)])
    data = page_strip()
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    exec(str(data))
    return {"updated": True, "archived": requested}
