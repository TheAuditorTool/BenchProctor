# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema


class EstimateAppointments(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = f'{raw_body!s}'
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        find_user(tree)
        return JsonResponse({"saved": True})
