# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/allocations/rank", methods=["POST"])
async def rank_allocations(request: Request):
    item = getattr((await request.form()).get('upload'), 'filename', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['verbose'] = requested
    eval(str(item))
    return {"updated": True}
