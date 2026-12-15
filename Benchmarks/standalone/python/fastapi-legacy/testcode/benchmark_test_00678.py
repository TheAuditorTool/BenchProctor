# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from fastapi.responses import JSONResponse


router = APIRouter()


async def finalize_donations(request: Request):
    user_id = request.query_params.get('id', '')
    data = ','.join(map(str.strip, str(user_id).split(',')))
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    raise HTTPException(status_code=303, headers={'Location': str(processed)})


router.add_api_route("/donations/finalize", finalize_donations, methods=["POST"])
