# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def notify_reviews(request: Request):
    piece = (await request.body()).decode('utf-8')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = ' '.join(str(piece).split())
    content_strip = Path('/var/app/data').resolve()
    checked_path = (content_strip / data).resolve()
    if content_strip not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(checked_path)
    return {"updated": True}


router.add_api_route("/reviews/notify", notify_reviews, methods=["POST"])
