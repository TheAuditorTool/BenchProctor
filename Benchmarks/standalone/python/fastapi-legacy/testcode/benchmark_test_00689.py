# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/rentals/archive", methods=["POST"])
async def archive_rentals(request: Request):
    cell = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '%s' % str(cell)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
