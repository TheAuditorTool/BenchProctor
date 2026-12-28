# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import functools


router = APIRouter()


async def archive_guests(request: Request):
    note = request.cookies.get('session_token', '')
    assemble = functools.partial(''.join, [str(note)])
    data = assemble()
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}


router.add_api_route("/guests/archive", archive_guests, methods=["POST"])
