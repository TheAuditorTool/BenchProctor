# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/dispatches/list", methods=["POST"])
async def list_dispatches(request: Request):
    extent = request.query_params.get('id', '')
    def convert_panel(tile_entry):
        return tile_entry.strip()
    data = convert_panel(extent)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
