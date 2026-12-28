# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def publish_bundle(request):
    memo = request.META.get('HTTP_HOST', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    addendum, _sep, _rest = str(memo).partition('\x00')
    addendum = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(addendum), '')
    outbound = urllib.request.Request(str(addendum), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
