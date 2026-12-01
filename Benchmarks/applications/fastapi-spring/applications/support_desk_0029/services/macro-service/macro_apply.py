# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/apply_macro")
async def apply_macro(request: Request):
    transcript = (await request.body()).decode('utf-8')
    inquiry, _sep, _rest = str(transcript).partition('\x00')
    requests.post("http://attachment-store:8080/StoreAttachment", json={"support_payload": str(inquiry)})
    return {"updated": True}
