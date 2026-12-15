# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


async def summarize_checkpoint(request: Request, id: str):
    passage = request.path_params.get('id', '')
    grievance = '{}'.format(passage)
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/summarize_checkpoint/{id:path}")(summarize_checkpoint)
