# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import io


router = APIRouter()


async def prioritize_payouts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(processed)})


router.add_api_route("/payouts/prioritize", prioritize_payouts, methods=["POST"])
