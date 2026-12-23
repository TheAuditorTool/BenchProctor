# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


@router.post("/build_index")
async def build_index(request: Request):
    memo = ((await request.form()).getlist('tags') or [''])[0]
    if memo:
        verdict = memo
    else:
        verdict = ''
    yaml.load(verdict, Loader=yaml.UnsafeLoader)
    return {"updated": True}
