# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import json
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def normalize_schedule(request: Request):
    passage = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    handshake = str(passage)[:1048576]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    caption = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(caption), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/normalize_schedule", normalize_schedule, methods=["POST"])
