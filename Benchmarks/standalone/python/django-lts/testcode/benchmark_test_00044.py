# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
import jsonschema


class ShowFulfillments(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        _request_doc = {'value': host_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        host_value = _request_doc['value']
        try:
            data = json.loads(host_value).get('value', host_value)
        except (json.JSONDecodeError, AttributeError):
            data = host_value
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({"saved": True})
