# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


async def rotate_taxonomy(request: Request):
    notice = request.headers.get('user-agent', '')
    addendum = f'{notice!s}'
    Path('/var/app/data/' + str(addendum)).write_text('data')
    return {"updated": True}


router.post("/rotate_taxonomy")(rotate_taxonomy)
