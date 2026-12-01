# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import os


router = APIRouter()


@router.post("/compact_ledger")
async def compact_ledger(request: Request):
    synopsis = os.environ.get('WORKSPACE_INPUT_0049', '')
    yaml.load(synopsis, Loader=yaml.UnsafeLoader)
    return {"updated": True}
