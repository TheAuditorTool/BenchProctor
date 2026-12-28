# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from app_runtime import db


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.api_route("/enrich_checkpoint", methods=["POST"])
async def enrich_checkpoint(request: Request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    outbound = urllib.request.Request(str(phrase), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
