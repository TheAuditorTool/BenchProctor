# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import base64


class BundleTile:
    def __init__(self, cell):
        self._raw = cell
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def track_bids(request: Request):
    posting_part = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = BundleTile(posting_part).value
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/bids/track", track_bids, methods=["POST"])
