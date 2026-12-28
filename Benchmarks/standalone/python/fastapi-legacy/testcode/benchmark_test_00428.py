# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from pydantic import create_model


router = APIRouter()


async def estimate_inspections(request: Request):
    listing = request.headers.get('authorization', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = bytes.fromhex(listing).decode('utf-8', 'ignore')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    passage_sheet = io.FileIO(checked_path)
    return StreamingResponse(passage_sheet, media_type='application/octet-stream')


router.add_api_route("/inspections/estimate", estimate_inspections, methods=["POST"])
