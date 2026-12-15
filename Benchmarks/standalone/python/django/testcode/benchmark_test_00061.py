# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema


class NotifyTrips(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = '%s' % str(tag_value)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(processed) + '"]')
        return JsonResponse({"saved": True})
