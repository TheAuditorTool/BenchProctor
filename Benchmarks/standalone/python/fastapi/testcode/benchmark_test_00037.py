# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import urllib.parse
import re
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.api_route("/drivers/transfer", methods=["POST"])
async def transfer_drivers(request: Request):
    requested = request.query_params.get('feedback_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JSONResponse({'error': 'invalid url'}, status_code=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JSONResponse({'error': 'forbidden host'}, status_code=403)
        request.session['feedback_url'] = requested
    subject_column = request.headers.get('x-custom-header', '')
    subject_column = create_model('_RequestModel', value=(str | None, None))(value=subject_column).value
    tile_item = {'value': '', 'mode': 'plain'} | {'value': subject_column}
    data = tile_item['value']
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
