# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import re
from app_runtime import redis_client


router = APIRouter()


async def collect_decision(request: Request):
    heading = redis_client.get('user_data')
    grievance = re.fullmatch(r'(.*)', str(heading), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(grievance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    grievance = verified_payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(grievance))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/collect_decision", collect_decision, methods=["POST"])
