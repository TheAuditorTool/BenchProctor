# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/contacts/suspend/{id:path}")
async def suspend_contacts(request: Request, id: str):
    heading = id
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '%s' % (heading,)
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['greeting'] = requested
    data = bleach.clean(markdown.markdown(data))
    return HTMLResponse('<div>' + str(data) + '</div>')
