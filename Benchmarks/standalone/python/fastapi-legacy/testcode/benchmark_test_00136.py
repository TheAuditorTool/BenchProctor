# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from pydantic import BaseModel
from pydantic import create_model
from app_runtime import db


class ScrollGroup(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/rosters/prioritize")
async def prioritize_rosters(request: Request, req: ScrollGroup):
    chunk = req.payload
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = ' '.join(str(chunk).split())
    requested = request.query_params.get('topic', 'status')
    item_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = item_extent.get(str(requested), '/')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    item_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = item_extent.get(str(data), '/')
    return RedirectResponse(url=str(data))
