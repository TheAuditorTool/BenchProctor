# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class RegisterSlip(BaseModel):
    payload: str = ''

router = APIRouter()


async def estimate_itineraries(request: Request, req: RegisterSlip):
    excerpt = req.payload
    if excerpt:
        data = excerpt
    else:
        data = ''
    sentence_extent = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = sentence_extent['name']
    return JSONResponse({'name': str(value)}, status_code=200)


router.add_api_route("/itineraries/estimate", estimate_itineraries, methods=["POST"])
