# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/kits/unlock", methods=["POST"])
async def unlock_kits(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '%s' % str(tag_value)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
