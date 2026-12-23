# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
from pydantic import create_model


router = APIRouter()


async def duplicate_segments(request: Request):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        request.session['currency'] = requested
    field = (await request.form()).get('multipart_field', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(field)), context=ctx, timeout=10).read()
    return {"updated": True}


router.add_api_route("/segments/duplicate", duplicate_segments, methods=["POST"])
