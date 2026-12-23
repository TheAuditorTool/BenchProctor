# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def archive_summary(request: Request):
    snippet = request.headers.get('user-agent', '')
    kind = 'json' if str(snippet).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            restock = str(snippet).strip()
        case _:
            restock = str(snippet)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(restock))
    return {"updated": True}


router.add_api_route("/archive_summary", archive_summary, methods=["POST"])
