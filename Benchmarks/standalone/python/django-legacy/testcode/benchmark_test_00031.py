# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
from marshmallow import Schema, fields


class RateRewards(View):
    def post(self, request):
        content = request.GET.get('id', '')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        try:
            data = json.loads(content).get('value', content)
        except (json.JSONDecodeError, AttributeError):
            data = content
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
