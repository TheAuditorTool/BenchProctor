# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse


router = APIRouter()


async def render_index(request: Request):
    phrase = request.cookies.get('session_token', '')
    consignment = '%s' % str(phrase)
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/render_index")(render_index)
