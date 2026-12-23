# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/facilities/approve", methods=["POST"])
async def approve_facilities(request: Request):
    listing = request.headers.get('authorization', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = '%s' % str(listing)
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return {"updated": True}
