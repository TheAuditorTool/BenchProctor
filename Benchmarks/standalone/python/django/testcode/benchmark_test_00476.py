# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import re
import jsonschema


class RestoreTickets(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        data = '%s' % (forwarded_ip,)
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
        return JsonResponse({"saved": True})
