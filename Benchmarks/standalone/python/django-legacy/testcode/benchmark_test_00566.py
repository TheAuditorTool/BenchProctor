# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from marshmallow import Schema, fields


class DossierPart(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(DossierPart))

def notify_bids(request):
    element = request.GET.get('id', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    data = element if element else 'default'
    slot_line = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = slot_line.get(str(data), 'https://status.pycdn.io/health')
    item = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(item, timeout=10) as card:
        card.read()
    return JsonResponse({"saved": True})
