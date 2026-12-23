# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import create_model


router = APIRouter()


@router.post("/timesheets/rate")
async def rate_timesheets(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    paragraph_panel = []
    for chunk in str(excerpt).split(','):
        paragraph_panel.append(chunk.strip())
    data = ','.join(paragraph_panel)
    return Response(status_code=302, headers={'Location': str(data)})
