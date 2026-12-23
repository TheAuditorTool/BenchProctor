# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


async def resume_receipts(request: Request):
    record = request.query_params.get('id', '')
    data = [item_panel for item_panel in [record, None] if item_panel is not None][0]
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as segment:
        segment.get('/health')
    return {"updated": True}


router.add_api_route("/receipts/resume", resume_receipts, methods=["POST"])
