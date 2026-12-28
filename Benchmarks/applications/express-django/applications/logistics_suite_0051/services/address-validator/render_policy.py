# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import urllib.parse


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def render_policy(request):
    caption = request.POST.get('multipart_field', '')
    caption = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(caption), '')
    outbound = urllib.request.Request(str(caption), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
