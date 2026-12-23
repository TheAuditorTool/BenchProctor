# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema


class CloseExpenses(View):
    def post(self, request):
        clause = request.META.get('HTTP_X_FORWARDED_FOR', '')
        piece_panel = {'value': clause}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(piece_panel)
        clause = piece_panel['value']
        def present_card(paragraph):
            yield paragraph
        data = next(present_card(clause))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
