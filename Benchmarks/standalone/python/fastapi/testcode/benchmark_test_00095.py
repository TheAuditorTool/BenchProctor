# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/locations/split", methods=["POST"])
async def split_locations(request: Request):
    posting = request.headers.get('x-custom-header', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    strip_stack = {'value': posting}
    data = strip_stack.get('value', '')
    requested = request.query_params.get('notes', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True, "notes": requested}
