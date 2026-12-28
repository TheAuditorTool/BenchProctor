# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


async def transfer_listings(request: Request):
    portion = request.cookies.get('session_token', '')
    assemble = functools.partial(''.join, [str(portion)])
    data = assemble()
    phrase_piece = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(phrase_piece, data))
    if not checked_path.startswith(phrase_piece + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}


router.add_api_route("/listings/transfer", transfer_listings, methods=["POST"])
