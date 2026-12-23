# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def summarize_digest(request: Request):
    tagline = (await request.body()).decode('utf-8')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    def normalize(value):
        return value.strip()
    bulletin = normalize(tagline)
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    outbound = urllib.request.Request(str(bulletin), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/summarize_digest", summarize_digest, methods=["POST"])
