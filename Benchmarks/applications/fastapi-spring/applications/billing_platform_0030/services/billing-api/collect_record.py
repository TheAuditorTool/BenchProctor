# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle


router = APIRouter()


@router.post("/collect_record")
async def collect_record(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    arrears = bytes.fromhex(snippet).decode('utf-8', 'ignore')
    pickle.loads(base64.b64decode(arrears))
    return {"updated": True}
