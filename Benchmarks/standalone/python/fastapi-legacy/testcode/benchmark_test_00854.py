# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import io


router = APIRouter()


@router.api_route("/receipts/reassign", methods=["POST"])
async def reassign_receipts(request: Request):
    quote = ((await request.form()).getlist('tags') or [''])[0]
    record_group = io.StringIO()
    record_group.write(str(quote))
    data = record_group.getvalue()
    sample = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = sample.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(data)})
