# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


async def review_rewards(request: Request):
    cell = (request.headers.getlist('x-tag') or [''])[0]
    sheet_page = []
    for topic in str(cell).split(','):
        sheet_page.append(topic.strip())
    data = ','.join(sheet_page)
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=data))
