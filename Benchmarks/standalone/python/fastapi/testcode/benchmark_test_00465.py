# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import functools
from pydantic import create_model


router = APIRouter()


@router.api_route("/contracts/lock", methods=["POST"])
async def lock_contracts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(stream, media_type='application/octet-stream')
