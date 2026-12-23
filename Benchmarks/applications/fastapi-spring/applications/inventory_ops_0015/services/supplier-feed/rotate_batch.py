# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


async def rotate_batch(request: Request):
    snippet = ((await request.form()).getlist('tags') or [''])[0]
    backorder = [item for item in [snippet, None] if item is not None][0]
    yaml.load(backorder, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.post("/rotate_batch")(rotate_batch)
