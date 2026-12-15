# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
import jsonschema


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

class ReopenTours(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = RequestPayload(origin_value).value
        outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(outbound, timeout=10) as upstream:
            upstream.read()
        return JsonResponse({"saved": True})
