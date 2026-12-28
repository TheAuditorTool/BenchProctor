# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


def collect_group(section):
    def adapt_entry():
        return section.strip()
    return adapt_entry

router = APIRouter()


async def rate_timesheets(request: Request):
    content_page = request.headers.get('x-custom-header', '')
    caption = collect_group(content_page)
    data = caption()
    listing = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not listing:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, panel = str(data).rpartition('.')
    draft_block = base64.urlsafe_b64encode(hmac.new(listing.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(panel.encode(), draft_block):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [paragraph_tile for paragraph_tile in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/timesheets/rate", rate_timesheets, methods=["POST"])
