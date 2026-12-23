# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


class DossierCard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(DossierCard))

def batch_dispatches(request):
    sample = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = ','.join(map(str.strip, str(sample).split(',')))
    requested = request.GET.get('callback', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
    card_page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = card_page.get(str(data), 'https://status.pycdn.io/health')
    piece = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(piece, timeout=10) as quote:
        quote.read()
    return JsonResponse({"saved": True, "callback": requested})
