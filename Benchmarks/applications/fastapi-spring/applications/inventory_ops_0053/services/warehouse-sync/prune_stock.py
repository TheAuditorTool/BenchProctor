# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def prune_stock(request: Request):
    preface = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    def normalize(value):
        return value.strip()
    backorder = normalize(preface)
    outbound = urllib.request.Request(str(backorder), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.post("/prune_stock")(prune_stock)
