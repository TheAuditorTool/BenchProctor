# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/hold")
async def hold_ratings(request: Request):
    card = ((await request.form()).getlist('tags') or [''])[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    request.session['data'] = str(card)
    return {"updated": True}
