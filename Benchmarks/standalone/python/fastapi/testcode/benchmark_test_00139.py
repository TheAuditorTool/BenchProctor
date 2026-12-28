# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class RegisterTile(BaseModel):
    payload: str = ''

router = APIRouter()


async def track_reservations(request: Request, req: RegisterTile):
    summary_extent = req.payload
    data = ' '.join(str(summary_extent).split())
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/reservations/track", track_reservations, methods=["POST"])
