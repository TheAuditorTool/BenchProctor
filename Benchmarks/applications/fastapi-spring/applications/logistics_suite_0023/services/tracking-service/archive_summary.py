# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/archive_summary")
async def archive_summary(request: Request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def values(item):
        yield item
    parcel = next(values(caption))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(parcel), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
