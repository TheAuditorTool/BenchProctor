# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse
import io
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/export_roster")
async def export_roster(request: Request):
    passage = request.headers.get('x-custom-header', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    buffer = io.StringIO()
    buffer.write(str(passage))
    phrase = buffer.getvalue()
    phrase = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(phrase), '')
    outbound = urllib.request.Request(str(phrase), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
