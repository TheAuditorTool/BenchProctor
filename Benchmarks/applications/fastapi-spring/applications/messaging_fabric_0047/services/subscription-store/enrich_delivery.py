# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def enrich_delivery(request: Request):
    tagline = (await request.form()).get('field', '')
    ctx = RequestContext(tagline, source='form')
    bulletin = ctx.payload
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    outbound = urllib.request.Request(str(bulletin), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/enrich_delivery", enrich_delivery, methods=["POST"])
