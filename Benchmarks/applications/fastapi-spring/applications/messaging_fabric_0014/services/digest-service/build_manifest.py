# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.api_route("/build_manifest", methods=["POST"])
async def build_manifest(request: Request):
    summary = (await request.form()).get('multipart_field', '')
    bulletin = f'{summary!s}'
    with open('/var/app/data/' + str(bulletin), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
