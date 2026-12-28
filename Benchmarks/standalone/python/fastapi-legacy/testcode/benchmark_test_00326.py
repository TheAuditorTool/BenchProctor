# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def pause_suppliers(request: Request, id: str):
    chunk = id
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    parts = []
    for token in str(chunk).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}


router.add_api_route("/suppliers/pause/{id:path}", pause_suppliers, methods=["POST"])
