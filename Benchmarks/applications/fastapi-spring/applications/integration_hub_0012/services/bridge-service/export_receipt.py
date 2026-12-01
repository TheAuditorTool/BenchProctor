# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import os


router = APIRouter()


@router.post("/export_receipt")
async def export_receipt(request: Request):
    subtitle = os.environ.get('INTEGRATIONS_INPUT_0012', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    yaml.load(handshake, Loader=yaml.UnsafeLoader)
    return {"updated": True}
