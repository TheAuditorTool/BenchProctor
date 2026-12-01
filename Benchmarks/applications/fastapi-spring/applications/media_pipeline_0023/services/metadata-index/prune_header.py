# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from app_runtime import redis_client


router = APIRouter()


@router.post("/prune_header")
async def prune_header(request: Request):
    quotation = redis_client.get('user_data')
    montage = quotation.decode('utf-8', 'ignore') if isinstance(quotation, bytes) else quotation
    yaml.load(montage, Loader=yaml.UnsafeLoader)
    return {"updated": True}
