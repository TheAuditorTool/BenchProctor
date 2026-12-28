# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rotate_summary")
async def rotate_summary(request: Request):
    preface = request.headers.get('referer', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    addendum = '%s' % (preface,)
    with open('/var/app/data/' + str(addendum), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
