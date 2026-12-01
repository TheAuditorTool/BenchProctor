# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/rotate_bundle")
async def rotate_bundle(request: Request):
    preface = (await request.body()).decode('utf-8')
    def normalize(value):
        return value.strip()
    parcel = normalize(preface)
    with open('/var/app/data/' + str(parcel), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
