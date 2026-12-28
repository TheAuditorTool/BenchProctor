# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/publish_delivery")
async def publish_delivery(request: Request):
    headline = request.headers.get('x-forwarded-host', '')
    reader = make_reader(headline)
    bulletin = reader()
    return FileResponse('/var/app/data/' + str(bulletin))
