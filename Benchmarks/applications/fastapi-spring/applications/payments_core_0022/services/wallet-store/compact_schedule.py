# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/compact_schedule", methods=["POST"])
async def compact_schedule(request: Request):
    subject = (await request.json()).get('payload', '')
    ledger, _sep, _rest = str(subject).partition('\x00')
    documents = [json.loads(line) for line in str(ledger).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
