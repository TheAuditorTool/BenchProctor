# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse


router = APIRouter()


async def publish_roster(request: Request):
    notice = (await request.form()).get('multipart_field', '')
    verdict = notice if notice else 'default'
    stream = io.FileIO('/var/app/data/' + str(verdict))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/publish_roster", publish_roster, methods=["POST"])
