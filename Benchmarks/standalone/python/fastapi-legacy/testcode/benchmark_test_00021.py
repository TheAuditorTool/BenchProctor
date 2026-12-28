# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import json
from pydantic import create_model


router = APIRouter()


@router.post("/reassign")
async def reassign_shifts(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    topic_card = {'value': '', 'mode': 'plain'} | {'value': caption}
    data = topic_card['value']
    row = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = row.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(data)})
