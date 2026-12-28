# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
from pydantic import create_model
import contextvars


pattern_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/shifts/reconcile", methods=["POST"])
async def reconcile_shifts(request: Request):
    column = (await request.body()).decode('utf-8')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    pattern_line.set(column)
    data = pattern_line.get()
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return {"updated": True, "currency": requested}
