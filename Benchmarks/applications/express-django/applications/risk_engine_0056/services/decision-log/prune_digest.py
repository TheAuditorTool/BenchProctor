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
def prune_digest(request):
    tagline = request.GET.get('id', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    grievance = tagline if tagline else 'default'
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
