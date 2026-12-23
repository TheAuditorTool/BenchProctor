# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class CreatePartners(View):
    def post(self, request):
        extent = request.META.get('HTTP_AUTHORIZATION', '')
        extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
        data = ' '.join(str(extent).split())
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
