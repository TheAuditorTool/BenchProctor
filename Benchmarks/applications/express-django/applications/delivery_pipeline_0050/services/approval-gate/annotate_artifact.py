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
def annotate_artifact(request):
    headline = request.body.decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    blurb = options['value']
    blurb = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(blurb), '')
    outbound = urllib.request.Request(str(blurb), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return JsonResponse({"saved": True})
