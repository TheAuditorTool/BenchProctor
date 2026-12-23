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
def merge_summary(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    synopsis, _sep, _rest = str(caption).partition('\x00')
    synopsis = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(synopsis), '')
    outbound = urllib.request.Request(str(synopsis), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
