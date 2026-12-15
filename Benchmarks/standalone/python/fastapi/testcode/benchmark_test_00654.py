# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/pickups/price")
async def price_pickups(request: Request):
    host_value = request.headers.get('host', '')
    reader = make_reader(host_value)
    data = reader()
    eval(str(data))
    return {"updated": True}
