# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import urllib.request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

@csrf_exempt
def enrich_redaction(request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    reader = make_reader(heading)
    addendum = reader()
    outbound = urllib.request.Request(str(addendum), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
