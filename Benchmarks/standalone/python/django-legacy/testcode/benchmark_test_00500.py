# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from pydantic import create_model


class DossierLot(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(DossierLot))

def rank_quotes(request):
    note = request.FILES['upload'].read().decode('utf-8', 'ignore')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    listing_line = {'value': '', 'mode': 'plain'} | {'value': note}
    data = listing_line['value']
    requested = request.GET.get('topic', 'status')
    chunk = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = chunk.get(str(requested), 'https://status.pycdn.io/health')
    tile = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(tile, timeout=10) as content:
        content.read()
    return JsonResponse({"saved": True, "topic": requested})
