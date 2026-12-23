# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import BaseModel
from pydantic import create_model


class FolioField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/carts/list", methods=["POST"])
async def list_carts(request: Request, req: FolioField):
    extent = req.payload
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    convert_group = lambda extent_part: extent_part.strip()
    data = convert_group(extent)
    data = bleach.clean(data)
    return HTMLResponse('<div>' + str(data) + '</div>')
