# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

router = APIRouter()


@router.post("/rotate_threshold")
async def rotate_threshold(request: Request):
    memo = os.environ.get('INTEGRATIONS_INPUT_0028', '')
    handshake = trim_value(memo)
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}
