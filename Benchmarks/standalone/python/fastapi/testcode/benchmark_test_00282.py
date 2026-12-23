# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from pydantic import create_model


router = APIRouter()


@router.api_route("/visits/extend/{id:path}", methods=["POST"])
async def extend_visits(request: Request, id: str):
    panel = id
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    row_line = str(panel).split(',')
    data = ' '.join(row_line)
    snapshot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = snapshot.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(data)})
