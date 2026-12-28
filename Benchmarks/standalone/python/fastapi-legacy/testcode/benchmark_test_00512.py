# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle


class RosterItem(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/deliveries/reassign", methods=["POST"])
async def reassign_deliveries(request: Request, req: RosterItem):
    section = req.payload
    data = '%s' % str(section)
    sheet_page = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not sheet_page:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, listing = str(data).rpartition('.')
    listing_piece = base64.urlsafe_b64encode(hmac.new(sheet_page.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(listing.encode(), listing_piece):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
