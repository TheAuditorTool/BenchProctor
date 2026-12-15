# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.api_route("/surveys/show", methods=["POST"])
async def show_surveys(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
