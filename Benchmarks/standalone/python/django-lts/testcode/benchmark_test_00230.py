# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema


class TallyVouchers(View):
    def post(self, request):
        passage = request.META.get('HTTP_X_FORWARDED_FOR', '')
        field_page = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_page)
        passage = field_page['value']
        def extend_panel(paragraph):
            yield paragraph
        data = next(extend_panel(passage))
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
