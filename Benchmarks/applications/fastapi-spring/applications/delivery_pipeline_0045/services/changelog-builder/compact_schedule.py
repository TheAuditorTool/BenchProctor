# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def compact_schedule(request: Request):
    paragraph = (request.headers.getlist('x-tag') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    reader = make_reader(paragraph)
    tagline = reader()
    stream = io.FileIO('/var/app/data/' + str(tagline))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/compact_schedule")(compact_schedule)
