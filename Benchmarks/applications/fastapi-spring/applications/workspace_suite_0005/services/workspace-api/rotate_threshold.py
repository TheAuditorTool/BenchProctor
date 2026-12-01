# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/rotate_threshold")
async def rotate_threshold(request: Request):
    citation = getattr((await request.form()).get('upload'), 'filename', '')
    snippet = '%s' % str(citation)
    requests.get(str(snippet), allow_redirects=False)
    return {"updated": True}
