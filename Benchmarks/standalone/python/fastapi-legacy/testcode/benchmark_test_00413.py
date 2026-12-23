# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


@router.post("/quotes/merge")
async def merge_quotes(request: Request):
    remark = request.headers.get('accept', '')
    data = '{}'.format(remark)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
