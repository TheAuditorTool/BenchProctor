# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def format_document(request: Request):
    note = request.headers.get('origin', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary = str(note).replace('\x00', '')
    outbound = urllib.request.Request(str(summary), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.post("/format_document")(format_document)
