# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def plan_receipts(request: Request):
    quote = (request.headers.getlist('x-tag') or [''])[0]
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    listing_batch = []
    for notice in str(quote).split(','):
        listing_batch.append(notice.strip())
    data = ','.join(listing_batch)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(chunk) <= 32 for chunk in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(status_code=302, headers={'Location': str(data)})


router.add_api_route("/receipts/plan", plan_receipts, methods=["POST"])
