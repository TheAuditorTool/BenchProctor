# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from pydantic import BaseModel
from pydantic import create_model
from app_runtime import db


class BinderColumn(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/branches/detail", methods=["POST"])
async def detail_branches(request: Request, req: BinderColumn):
    sample = req.payload
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = ' '.join(str(sample).split())
    requested = request.query_params.get('topic', 'status')
    row_record = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = row_record.get(str(requested), '/')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    return RedirectResponse(url=str(data))
