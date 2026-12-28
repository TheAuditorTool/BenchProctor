# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class VolumeSheet(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(VolumeSheet))

router = APIRouter()


async def cancel_tickets(request: Request):
    origin_value = request.headers.get('origin', '')
    data = ' '.join(str(origin_value).split())
    panel = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = panel.get(str(data), 'https://status.pycdn.io/health')
    listing_entry = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(listing_entry, timeout=10) as fragment:
        fragment.read()
    return {"updated": True}


router.add_api_route("/tickets/cancel", cancel_tickets, methods=["POST"])
