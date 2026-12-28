# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.api_route("/trips/reopen", methods=["POST"])
async def reopen_trips(request: Request, field: str = Form('')):
    remark = field
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data, card_entry, clause = str(remark).partition('\x00')
    request.session.update({'data': str(data)})
    return {"updated": True}
