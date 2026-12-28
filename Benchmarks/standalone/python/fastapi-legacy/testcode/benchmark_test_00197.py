# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/reviews/approve")
async def approve_reviews(request: Request):
    section = getattr((await request.form()).get('upload'), 'filename', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['verbose'] = requested
    section = 'true' if str(section).lower() in ('true', '1', 'yes', 'on') else 'false'
    section = str(section == 'true')
    eval(str(section))
    return {"updated": True}
