# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/customers/transfer", methods=["POST"])
async def transfer_customers(request: Request):
    piece = request.headers.get('authorization', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = '%s' % str(piece)
    card_batch = {'config.json', 'index.html', 'readme.md'}
    if data not in card_batch:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return {"updated": True}
