# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from fastapi import Form
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def lock_trainings(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    reader = make_reader(field_value)
    data = reader()
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
