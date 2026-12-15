# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def cancel_periods(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_value.set(cookie_value)
    data = _request_value.get()
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return {"updated": True, "page": page}
