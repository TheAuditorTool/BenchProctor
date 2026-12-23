# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import urllib.parse
import re
from pydantic import create_model
from app_runtime import db


class FolioBatch:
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


async def assign_shifts(request: Request):
    sample_block = request.headers.get('authorization', '')
    sample_block = create_model('_RequestModel', value=(str | None, None))(value=sample_block).value
    data = FolioBatch(sample_block).value
    requested = request.query_params.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/shifts/assign", assign_shifts, methods=["POST"])
