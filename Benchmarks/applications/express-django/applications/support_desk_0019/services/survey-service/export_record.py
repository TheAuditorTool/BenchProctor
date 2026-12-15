# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
from marshmallow import Schema, fields


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def export_record(request):
    note = request.body.decode('utf-8')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    if note:
        grievance = note
    else:
        grievance = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(inquiry), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
