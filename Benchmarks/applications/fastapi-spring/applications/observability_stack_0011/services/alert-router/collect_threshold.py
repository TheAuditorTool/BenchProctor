# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json


router = APIRouter()


@router.post("/collect_threshold")
async def collect_threshold(request: Request):
    caption = (await request.json()).get('payload', '')
    try:
        gauge = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        gauge = caption
    yaml.load(gauge, Loader=yaml.UnsafeLoader)
    return {"updated": True}
