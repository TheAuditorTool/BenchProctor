# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import json
import urllib.parse
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def reconcile_ledger(request):
    heading = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    cohort = RequestPayload(heading).value
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    outbound = urllib.request.Request(str(cohort), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
