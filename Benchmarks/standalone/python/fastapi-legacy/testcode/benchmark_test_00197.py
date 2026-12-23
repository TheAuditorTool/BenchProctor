# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


async def create_orders(request: Request):
    panel = request.headers.get('authorization', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data, text_piece, piece = str(panel).partition('\x00')
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/orders/create", create_orders, methods=["POST"])
