# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import urllib.request
import requests
from fastapi import Form
from pydantic import create_model


def adapt_card(caption):
    def extend_sheet():
        return caption.strip()
    return extend_sheet

router = APIRouter()


async def archive_jobs(request: Request, field: str = Form('')):
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    page_card = field
    page_card = create_model('_RequestModel', value=(str | None, None))(value=page_card).value
    heading = adapt_card(page_card)
    data = heading()
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return {"updated": True, "currency": requested}


router.add_api_route("/jobs/archive", archive_jobs, methods=["POST"])
