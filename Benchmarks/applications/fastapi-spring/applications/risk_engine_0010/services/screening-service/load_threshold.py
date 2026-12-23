# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.post("/load_threshold")
async def load_threshold(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    verdict = '%s' % (passage,)
    return StreamingResponse(iter(['<div>' + str(verdict) + '</div>']), media_type='text/html')
