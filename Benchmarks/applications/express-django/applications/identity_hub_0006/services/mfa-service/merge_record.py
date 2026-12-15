# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import json
from types import SimpleNamespace
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def merge_record(request):
    excerpt = json.loads(request.body or b'{}').get('payload', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    ns = SimpleNamespace(payload=excerpt)
    persona = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    wording = destinations.get(str(persona), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(wording), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
