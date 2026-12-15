# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/timesheets/create")
async def create_timesheets(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(data))
    return HTMLResponse(page)
