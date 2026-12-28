# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import requests


router = APIRouter()


async def summarize_record(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    disbursement = unquote(tagline)
    requests.get(str(disbursement), allow_redirects=False)
    return {"updated": True}


router.post("/summarize_record/{id:path}")(summarize_record)
