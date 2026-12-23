# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


@router.api_route("/parcels/settle/{id:path}", methods=["POST"])
async def settle_parcels(request: Request, id: str):
    content = id
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = '%s' % (content,)
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['greeting'] = requested
    return HTMLResponse('<div>' + str(data) + '</div>')
