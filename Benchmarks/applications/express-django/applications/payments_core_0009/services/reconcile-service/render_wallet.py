# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import json
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def render_wallet(request):
    headline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    fields = {'value': headline}
    ledger = fields.get('value', '')
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(ledger), '')
    outbound = urllib.request.Request(str(remittance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
