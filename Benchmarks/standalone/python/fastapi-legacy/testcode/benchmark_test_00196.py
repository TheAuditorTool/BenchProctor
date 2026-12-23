# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/events/cancel", methods=["POST"])
async def cancel_events(request: Request):
    listing = (await request.body()).decode('utf-8')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = str(listing).replace('\x00', '')
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "order_by": requested}
