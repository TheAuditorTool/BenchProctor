# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/programs/plan", methods=["POST"])
async def plan_programs(request: Request):
    section = request.headers.get('user-agent', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    portion_row = io.StringIO()
    portion_row.write(str(section))
    data = portion_row.getvalue()
    posting = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not posting:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, listing = str(data).rpartition('.')
    content_card = base64.urlsafe_b64encode(hmac.new(posting.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(listing.encode(), content_card):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
