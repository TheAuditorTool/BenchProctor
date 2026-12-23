# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import urllib.request
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def annotate_policy(request):
    passage = request.POST.get('field', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    form = FormData(payload=passage)
    heading = form.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    heading = destinations.get(str(heading), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(heading), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
