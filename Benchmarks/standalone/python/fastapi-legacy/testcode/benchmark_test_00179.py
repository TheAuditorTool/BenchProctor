# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import create_model


def derive_block(chunk):
    def present_slip():
        return chunk.strip()
    return present_slip

router = APIRouter()


@router.post("/positions/reassign")
async def reassign_positions(request: Request):
    requested = request.query_params.get('area', 'orders')
    excerpt_stack = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = excerpt_stack.get(str(requested), '/')
    request.session['area'] = requested
    summary = (request.headers.getlist('x-tag') or [''])[0]
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    segment = derive_block(summary)
    data = segment()
    return Response(status_code=302, headers={'Location': str(data)})
