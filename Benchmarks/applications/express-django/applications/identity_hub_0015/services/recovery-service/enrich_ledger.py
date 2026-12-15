# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import json


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def enrich_ledger(request):
    citation = request.POST.get('multipart_field', '')
    try:
        persona = json.loads(citation).get('value', citation)
    except (json.JSONDecodeError, AttributeError):
        persona = citation
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(persona), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(preface), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
