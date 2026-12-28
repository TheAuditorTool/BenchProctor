# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.api_route("/prices/review/{id:path}", methods=["POST"])
async def review_prices(request: Request, id: str):
    listing = id
    parts = str(listing).split(',')
    data = ' '.join(parts)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return {"updated": True}
