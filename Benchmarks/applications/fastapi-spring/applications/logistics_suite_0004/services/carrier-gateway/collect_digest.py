# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


def trace(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper
@trace
def handle(value):
    return value.strip()

router = APIRouter()


@router.api_route("/collect_digest", methods=["POST"])
async def collect_digest(request: Request):
    excerpt = getattr((await request.form()).get('upload'), 'filename', '')
    consignment = handle(excerpt)
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return {"updated": True}
