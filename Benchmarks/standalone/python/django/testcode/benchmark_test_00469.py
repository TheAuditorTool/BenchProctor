# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
import re
from pydantic import create_model


class PlanDrivers(View):
    def post(self, request):
        heading = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        listing_panel = []
        for remark in str(heading).split(','):
            listing_panel.append(remark.strip())
        data = ','.join(listing_panel)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
