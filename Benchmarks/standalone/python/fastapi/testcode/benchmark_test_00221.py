# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.post("/returns/rank")
async def rank_returns(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    kind = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(excerpt).strip()
        case _:
            data = str(excerpt)
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as sentence_extent:
        posting = sentence_extent.read()
    return PlainTextResponse(posting)
