# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class BookletPiece(BaseModel):
    payload: str = ''

router = APIRouter()


async def reconcile_articles(request: Request, req: BookletPiece):
    listing = req.payload
    data = ' '.join(str(listing).split())
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/articles/reconcile", reconcile_articles, methods=["POST"])
