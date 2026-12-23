# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse
from pydantic import create_model
from app_runtime import db


class PortfolioRecord:
    def __init__(self, item):
        self._raw = item
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.api_route("/appointments/cancel", methods=["POST"])
async def cancel_appointments(request: Request):
    outline_extent = request.headers.get('authorization', '')
    outline_extent = create_model('_RequestModel', value=(str | None, None))(value=outline_extent).value
    data = PortfolioRecord(outline_extent).value
    requested = request.query_params.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
