# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import json
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def load_comment(request: Request):
    excerpt = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    summary = f'{excerpt!s}'
    quotation = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(summary), '')
    outbound = urllib.request.Request(str(quotation), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/load_comment", load_comment, methods=["POST"])
