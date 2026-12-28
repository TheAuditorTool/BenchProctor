# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/contacts/hold", methods=["POST"])
async def hold_contacts(request: Request):
    card = request.headers.get('authorization', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    listing_part = str(card).split(',')
    data = ' '.join(listing_part)
    sentence = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    text = sentence.get(str(data))
    if text is None:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    value = text.upper()
    return JSONResponse({'plan': value}, status_code=200)
