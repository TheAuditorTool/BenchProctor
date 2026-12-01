# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import base64
import pickle


router = APIRouter()


@router.post("/build_profile")
async def build_profile(request: Request):
    summary = (await request.form()).get('field', '')
    remittance = unquote(summary)
    pickle.loads(base64.b64decode(remittance))
    return {"updated": True}
