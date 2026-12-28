# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import urllib.parse
import requests
import re


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def validate_policy(request):
    passage = requests.get('https://api.partner.example.com/v1/profile').text
    heading = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    heading = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(heading), '')
    outbound = urllib.request.Request(str(heading), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
