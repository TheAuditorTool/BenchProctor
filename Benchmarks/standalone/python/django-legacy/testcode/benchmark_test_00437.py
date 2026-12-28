# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema


class SettlePromotions(View):
    def post(self, request):
        segment = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': segment}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        segment = _request_doc['value']
        data = ' '.join(str(segment).split())
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
