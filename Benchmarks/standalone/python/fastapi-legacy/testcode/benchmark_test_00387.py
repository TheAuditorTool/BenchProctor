# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from jinja2 import Environment
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def price_inspections(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '{}'.format(json_value)
    content = Markup('<div>' + str(data) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


router.add_api_route("/inspections/price", price_inspections, methods=["POST"])
