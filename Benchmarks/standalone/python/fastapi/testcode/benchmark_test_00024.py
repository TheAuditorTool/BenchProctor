# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/bids/close/{id:path}", methods=["POST"])
async def close_bids(request: Request, id: str):
    path_value = id
    reader = make_reader(path_value)
    data = reader()
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(stream, media_type='application/octet-stream')
