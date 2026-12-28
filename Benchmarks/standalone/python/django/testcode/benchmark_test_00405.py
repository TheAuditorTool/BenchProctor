# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
import urllib.parse
import jsonschema


class PamphletSlip(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(PamphletSlip))

class PinSubscriptions(View):
    def post(self, request):
        slot = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        data = ' '.join(str(slot).split())
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        fragment_unit = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(fragment_unit, timeout=10) as subject:
            subject.read()
        return JsonResponse({"saved": True})
