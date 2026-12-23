# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hmac
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def settle_shipments(request: Request):
    subject = request.headers.get('origin', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % str(subject)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/shipments/settle", settle_shipments, methods=["POST"])
