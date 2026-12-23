# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.request
import json
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

async def split_kits(request: Request):
    segment = request.headers.get('accept', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    try:
        data = json.loads(segment).get('value', segment)
    except (json.JSONDecodeError, AttributeError):
        data = segment
    requested = request.query_params.get('section', 'catalog')
    memo_group = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = memo_group.get(str(requested), 'https://status.pycdn.io/health')
    memo_group = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = memo_group.get(str(data), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True, "section": requested}
