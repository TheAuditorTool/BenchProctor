# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/archive_record")
async def archive_record(request: Request):
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')
    reader = make_reader(heading)
    voucher = reader()
    backorder = bleach.clean(markdown.markdown(voucher))
    return StreamingResponse(iter(['<div>' + str(backorder) + '</div>']), media_type='text/html')
