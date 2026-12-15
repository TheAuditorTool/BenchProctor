# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import jsonschema


class NotifyLocations(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(origin_value)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
        return JsonResponse({"saved": True})
