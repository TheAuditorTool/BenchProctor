# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach


router = APIRouter()


async def transfer_tours(request: Request):
    remark = request.query_params.get('id', '')
    data = bytes.fromhex(remark).decode('utf-8', 'ignore')
    data = bleach.clean(markdown.markdown(data))
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/tours/transfer", transfer_tours, methods=["POST"])
